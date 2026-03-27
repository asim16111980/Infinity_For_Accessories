/**
 * 📸 Quick Sample Export
 * Generates one high-quality mockup immediately
 *
 * Usage: node export-sample.mjs
 */

import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const CONFIG = {
  mockupUrl: 'http://localhost:3000/mockup-pro.html',
  targetUrl: 'http://localhost:5173',
  outputDir: path.join(__dirname, 'exports', 'mockups'),
};

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`📁 Created directory: ${dirPath}`);
  }
}

async function exportSample() {
  console.log('📸 Starting Sample Export...\n');

  ensureDir(CONFIG.outputDir);

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const outputPath = path.join(CONFIG.outputDir, `sample-rose-gold-${timestamp}.png`);

  let browser;
  try {
    console.log('🌐 Launching browser...');
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1200 });

    // Navigate to mockup page
    console.log('🌐 Loading mockup generator...');
    await page.goto(CONFIG.mockupUrl, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.controls', { timeout: 10000 });

    // Set rose gold theme
    console.log('🎨 Applying Rose Gold theme...');
    await page.evaluate(() => {
      const btn = document.querySelector('[data-theme="rose"]');
      if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 500));

    // Set URL
    await page.evaluate((url) => {
      const urlInput = document.getElementById('url');
      if (urlInput) {
        urlInput.value = url;
        urlInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }, CONFIG.targetUrl);
    await new Promise(r => setTimeout(r, 2000));

    // Set logo
    await page.evaluate(() => {
      const logoInput = document.getElementById('logoText');
      const colorInput = document.getElementById('logoColor');
      if (logoInput) {
        logoInput.value = 'L';
        logoInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (colorInput) {
        colorInput.value = '#D4AF37';
        colorInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
    await new Promise(r => setTimeout(r, 500));

    // Enable specific devices
    console.log('📱 Configuring devices...');
    const devices = ['desktop', 'laptop', 'phone'];
    await page.evaluate((devices) => {
      // Uncheck all first
      const allCheckboxes = ['showDesktop', 'showLaptop', 'showTablet', 'showPhone', 'showWatch'];
      allCheckboxes.forEach(id => {
        const cb = document.getElementById(id);
        if (cb && cb.checked) cb.click();
      });

      // Check required devices
      const deviceMap = {
        desktop: 'showDesktop',
        laptop: 'showLaptop',
        tablet: 'showTablet',
        phone: 'showPhone',
        watch: 'showWatch'
      };
      devices.forEach(device => {
        const cbId = deviceMap[device];
        if (cbId) {
          const cb = document.getElementById(cbId);
          if (cb && !cb.checked) cb.click();
        }
      });

      // Set laptop model
      const laptopSelect = document.getElementById('laptopModel');
      if (laptopSelect) {
        laptopSelect.value = 'macbook-pro';
        laptopSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }

      // Set phone model
      const phoneSelect = document.getElementById('phoneModel');
      if (phoneSelect) {
        phoneSelect.value = 'iphone14';
        phoneSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }, devices);
    await new Promise(r => setTimeout(r, 3000));

    // Get dimensions and screenshot
    console.log('📸 Capturing screenshot...');
    const dimensions = await page.evaluate(() => {
      const container = document.querySelector('.mockup-container');
      if (!container) {
        // Fallback: capture entire page
        return { x: 0, y: 0, width: 2000, height: 3000 };
      }
      const rect = container.getBoundingClientRect();
      return {
        x: Math.max(0, rect.left + window.scrollX - 50),
        y: Math.max(0, rect.top + window.scrollY - 50),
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
    console.log(`   File: ${path.relative(__dirname, outputPath)}`);
    console.log(`   Size: ${(stats.size / 1024).toFixed(1)} KB`);
    console.log(`   Dimensions: ${Math.ceil(dimensions.width)}x${Math.ceil(dimensions.height)}px`);
    console.log('\n🎉 Ready for Freepik!');
    console.log('\n📋 Next Steps:');
    console.log('   1. Open the PNG to verify quality');
    console.log('   2. Adjust colors in mockup-pro.html if needed');
    console.log('   3. Upload to Freepik/Shutterstock');
    console.log('   4. For batch export: node export-mockups.mjs');

  } catch (error) {
    console.error('\n❌ Export failed:', error.message);
    console.error(error.stack);
    process.exit(1);
  } finally {
    if (browser) await browser.close();
  }
}

exportSample();
