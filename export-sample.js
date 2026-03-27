/**
 * 📸 Quick Sample Export
 * Generates one high-quality mockup immediately
 *
 * Usage: node export-sample.js
 */

import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function exportSample() {
  console.log('📸 Starting Sample Export...\n');

  const outputDir = './exports/mockups';
  ensureDir(outputDir);

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const outputPath = path.join(outputDir, `sample-rose-gold-${timestamp}.png`);

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1200 });

    // Navigate to mockup page
    console.log('🌐 Loading mockup generator...');
    await page.goto('http://localhost:3000/mockup-pro.html', { waitUntil: 'networkidle0' });
    await page.waitForSelector('.controls', { timeout: 10000 });

    // Set rose gold theme
    console.log('🎨 Applying Rose Gold theme...');
    await page.evaluate(() => {
      document.querySelector('[data-theme="rose"]').click();
    });
    await new Promise(r => setTimeout(r, 500));

    // Set URL
    await page.evaluate((url) => {
      document.getElementById('url').value = 'http://localhost:5173';
      document.getElementById('url').dispatchEvent(new Event('input', { bubbles: true }));
    }, 'http://localhost:5173');
    await new Promise(r => setTimeout(r, 2000));

    // Set logo
    await page.evaluate(() => {
      document.getElementById('logoText').value = 'L';
      document.getElementById('logoColor').value = '#D4AF37';
      document.getElementById('logoText').dispatchEvent(new Event('input'));
      document.getElementById('logoColor').dispatchEvent(new Event('input'));
    });
    await new Promise(r => setTimeout(r, 500));

    // Enable specific devices
    console.log('📱 Configuring devices...');
    const devices = ['desktop', 'laptop', 'phone'];
    await page.evaluate((devices) => {
      const allCheckboxes = ['showDesktop', 'showLaptop', 'showTablet', 'showPhone', 'showWatch'];
      allCheckboxes.forEach(id => {
        const cb = document.getElementById(id);
        if (cb && cb.checked) cb.click();
      });
      devices.forEach(device => {
        const map = { desktop: 'showDesktop', laptop: 'showLaptop', tablet: 'showTablet', phone: 'showPhone', watch: 'showWatch' };
        const cb = document.getElementById(map[device]);
        if (cb && !cb.checked) cb.click();
      });

      // Set models
      document.getElementById('laptopModel').value = 'macbook-pro';
      document.getElementById('laptopModel').dispatchEvent(new Event('change'));
      document.getElementById('phoneModel').value = 'iphone14';
      document.getElementById('phoneModel').dispatchEvent(new Event('change'));
    }, devices);
    await new Promise(r => setTimeout(r, 3000));

    // Get dimensions and screenshot
    console.log('📸 Capturing screenshot...');
    const dimensions = await page.evaluate(() => {
      const container = document.querySelector('.mockup-container');
      const rect = container.getBoundingClientRect();
      return {
        x: rect.left + window.scrollX - 50,
        y: rect.top + window.scrollY - 50,
        width: rect.width + 100,
        height: rect.height + 100
      };
    });

    await page.screenshot({
      path: outputPath,
      type: 'png',
      fullPage: false,
      captureBeyondViewport: true,
      clip: {
        x: Math.max(0, dimensions.x),
        y: Math.max(0, dimensions.y),
        width: Math.ceil(dimensions.width),
        height: Math.ceil(dimensions.height)
      }
    });

    const stats = fs.statSync(outputPath);
    console.log('\n✅ Sample exported successfully!');
    console.log(`   File: ${outputPath}`);
    console.log(`   Size: ${(stats.size / 1024).toFixed(1)} KB`);
    console.log(`   Dimensions: ${dimensions.width}x${dimensions.height}px`);
    console.log('\n🎉 Ready for Freepik!');
    console.log('\n💡 Tips:');
    console.log('   - Open the PNG and verify quality');
    console.log('   - Adjust colors/theme in mockup-pro.html if needed');
    console.log('   - For batch export, run: node export-mockups.js');

  } catch (error) {
    console.error('\n❌ Export failed:', error.message);
    process.exit(1);
  } finally {
    if (browser) await browser.close();
  }
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`📁 Created directory: ${dirPath}`);
  }
}

exportSample();
