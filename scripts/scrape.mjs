import puppeteer from 'puppeteer';
import fs from 'fs/promises';
import path from 'path';

const BASE_URL = 'https://lipai.unifesp.br';
const PAGES = [
  '/home',
  '/news',
  '/awards',
  '/conferences-and-events',
  '/lectures-and-presentations',
  '/scientific-journals',
  '/projects',
  '/teaching',
  '/team',
  '/join-us'
];

const OUTPUT_DIR = path.resolve(process.cwd(), '../lipai_scraped_data');

async function scrape() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  console.log(`Saving data to ${OUTPUT_DIR}`);

  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  
  // Set a nice viewport
  await page.setViewport({ width: 1280, height: 800 });

  const results = {};

  for (const pagePath of PAGES) {
    const url = `${BASE_URL}${pagePath}`;
    console.log(`Scraping ${url}...`);
    try {
      // Wait until network is idle to ensure JS rendering is done
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
      
      // Give it a tiny bit more time for any final rendering hooks
      await new Promise(r => setTimeout(r, 2000));
      
      // Extract main text content. Google sites uses a deeply nested structure,
      // but innerText preserves newlines nicely. We can also grab links.
      const data = await page.evaluate(() => {
        const text = document.body.innerText;
        // Optionally grab all links to preserve them
        const links = Array.from(document.querySelectorAll('a')).map(a => ({
          text: a.innerText,
          href: a.href
        })).filter(l => l.text.trim() !== '');
        
        return { text, links };
      });
      
      results[pagePath] = data;
      
      // Write individual file for easier inspection
      const filename = pagePath.replace('/', '') + '.json';
      await fs.writeFile(path.join(OUTPUT_DIR, filename), JSON.stringify(data, null, 2));
      console.log(`✅ Saved ${filename}`);
      
    } catch (e) {
      console.error(`❌ Failed to scrape ${url}:`, e.message);
    }
  }

  await browser.close();
  
  // Write master file
  await fs.writeFile(path.join(OUTPUT_DIR, 'all_data.json'), JSON.stringify(results, null, 2));
  console.log('🎉 Scraping complete!');
}

scrape().catch(console.error);
