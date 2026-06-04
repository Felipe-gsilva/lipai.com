#!/bin/bash

echo "🚀 Iniciando a instalação e configuração do Pueue + Systemd..."

# 1. Instalar o Pueue
#cargo install --locked pueue
#
## 2. Configurar o PATH
#echo 'export PATH="$PATH:$HOME/.cargo/bin"' >> ~/.bashrc
#export PATH="$PATH:$HOME/.cargo/bin"

# 3. Criar a estrutura e o arquivo do serviço Systemd
mkdir -p ~/.config/systemd/user/

cat << 'EOF' > ~/.config/systemd/user/pueued.service
[Unit]
Description=Pueue Daemon - CLI process scheduler and manager
After=network.target

[Service]
Type=simple
ExecStart=%h/.cargo/bin/pueued
Restart=always
RestartSec=5

[Install]
WantedBy=default.target
EOF

# 4. Parar qualquer processo antigo e recarregar o systemd
systemctl --user stop pueued.service 2>/dev/null
killall -9 pueued 2>/dev/null
systemctl --user daemon-reload
systemctl --user enable --now pueued.service
loginctl enable-linger $USER

# 5. Aguardar o daemon inicializar e gerar o socket
echo "⏳ Aguardando o daemon gerar o pueue.yml e abrir o socket..."
sleep 4

# 6. Configurar os grupos de recursos via CLI
pueue parallel 4 -g default
# O "|| true" evita que o script quebre se o grupo já existir
pueue group add gpu 2>/dev/null || true
pueue parallel 1 -g gpu

# 7. Injetar a blindagem da GPU no arquivo YAML usando Python via Here-Doc (Seguro contra aspas)
echo "🛡️ Configurando o isolamento de hardware..."
python3 << 'PYTHON_EOF'
import sys, os

config_path = os.path.expanduser("~/.config/pueue/pueue.yml")
if not os.path.exists(config_path):
    print(f"⚠️ Erro: Arquivo {config_path} não encontrado. Injeção manual necessária.")
    sys.exit(1)

with open(config_path, "r") as f:
    lines = f.readlines()

with open(config_path, "w") as f:
    in_daemon = False
    skip_shell = False
    for line in lines:
        if line.startswith("daemon:"):
            in_daemon = True
            f.write(line)
            # Injeta nossa regra de hardware perfeitamente indentada
            f.write("  shell_command:\n")
            f.write("    - \"bash\"\n")
            f.write("    - \"-c\"\n")
            f.write("    - |\n")
            f.write("      if [ \"$PUEUE_GROUP\" = \"gpu\" ]; then\n")
            f.write("          export CUDA_VISIBLE_DEVICES=\"0\"\n")
            f.write("      else\n")
            f.write("          export CUDA_VISIBLE_DEVICES=\"\"\n")
            f.write("      fi\n")
            f.write("      {{ pueue_command_string }}\n")
            continue
            
        # Pula a chave shell_command original e seus filhos, se existirem
        if in_daemon and line.strip().startswith("shell_command:"):
            skip_shell = True
            continue
            
        if skip_shell:
            if line.strip() == "" or line.startswith("    ") or line.strip().startswith("-"):
                continue
            else:
                skip_shell = False
                
        f.write(line)
PYTHON_EOF

# 8. Reiniciar o daemon para aplicar a proteção de VRAM
systemctl --user restart pueued.service
sleep 2

echo "✅ Tudo pronto! O Pueue está rodando, monitorado pelo systemd e com a RTX blindada."
pueue status
