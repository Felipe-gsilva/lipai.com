import puppeteer from 'puppeteer';
import fs from 'fs/promises';
import path from 'path';

const BASE_URL = 'https://lipai.unifesp.br';
const PAGES = [
  '/repository/awards',
  '/repository/conferences-and-events',
  '/repository/lectures-and-presentations',
  '/repository/scientific-journals'
];

const OUTPUT_DIR = path.resolve(process.cwd(), '../lipai_scraped_data');

async function scrape() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  
  for (const pagePath of PAGES) {
    const url = `${BASE_URL}${pagePath}`;
    console.log(`Scraping ${url}...`);
    try {
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
      await new Promise(r => setTimeout(r, 2000));
      
      const data = await page.evaluate(() => {
        const text = document.body.innerText;
        const links = Array.from(document.querySelectorAll('a')).map(a => ({
          text: a.innerText,
          href: a.href
        })).filter(l => l.text.trim() !== '');
        return { text, links };
      });
      
      const filename = pagePath.replace('/repository/', '') + '.json';
      await fs.writeFile(path.join(OUTPUT_DIR, filename), JSON.stringify(data, null, 2));
      console.log(`✅ Saved ${filename}`);
      
    } catch (e) {
      console.error(`❌ Failed to scrape ${url}:`, e.message);
    }
  }

  await browser.close();
  console.log('🎉 Scraping complete!');
}

scrape().catch(console.error);
