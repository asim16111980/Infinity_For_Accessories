/**
 * 🚀 Automated Mockup Exporter for "لمسة"
 * Uses Puppeteer to generate high-quality PNG mockups
 *
 * Usage:
 *   1. npm install puppeteer
 *   2. node export-mockups.js
 *
 * Generates: ./exports/mockups/[theme]-[devices]-[timestamp].png
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// Configuration - will be loaded from frontend or can be edited here
const CONFIG = {
  // Mockup page URL (served via HTTP)
  mockupUrl: 'http://localhost:3000/mockup-pro.html',

  // Website to show in mockup
  targetUrl: 'http://localhost:5173',

  // Output directory
  outputDir: './exports/mockups',

  // Browser options
  browserOptions: {
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-accelerated-2d-canvas',
      '--no-first-run',
      '--no-zygote',
      '--single-process', // Comment this if you need multiple tabs
    ]
  },

  // Screenshot options
  screenshot: {
    type: 'png',
    fullPage: false, // We'll crop to device
    captureBeyondViewport: true,
    omitBackground: false
  }
};

// Theme presets to export
const THEMES = [
  { name: 'rose-gold', bg1: '#B76E79', bg2: '#F7D1D9', accent: '#D4AF37' },
  { name: 'elegant-black', bg1: '#1a1a1a', bg2: '#333333', accent: '#D4AF37' },
  { name: 'pearl-white', bg1: '#FFFDD0', bg2: '#F5F5DC', accent: '#B76E79' },
  { name: 'royal-purple', bg1: '#4A0E4E', bg2: '#89216B', accent: '#FFD700' },
  { name: 'ocean-blue', bg1: '#0077BE', bg2: '#00B0E6', accent: '#ffffff' },
];

// Device combinations to export
const DEVICE_COMBINATIONS = [
  { name: 'desktop-only', devices: ['desktop'] },
  { name: 'mobile-first', devices: ['phone'] },
  { name: 'tablet-mobile', devices: ['tablet', 'phone'] },
  { name: 'full-suite', devices: ['desktop', 'laptop', 'tablet', 'phone'] },
  { name: 'professional', devices: ['desktop', 'laptop', 'tablet'] },
  { name: 'ultimate', devices: ['desktop', 'laptop', 'tablet', 'phone', 'watch'] },
];

// Logo options
const LOGO_OPTIONS = [
  { text: 'L', color: '#f97316' },
  { text: 'لمسة', color: '#D4AF37' },
  { text: '', color: 'none' }, // no logo
];

/**
 * Ensure output directory exists
 */
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`📁 Created directory: ${dirPath}`);
  }
}

/**
 * Generate filename for screenshot
 */
function generateFilename(theme, combo, logo) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const logoPart = logo.text ? `logo-${logo.text.substring(0, 3)}` : 'no-logo';
  return `${theme.name}-${combo.name}-${logoPart}-${timestamp}.png`;
}

/**
 * Set configuration in browser page
 */
async function configurePage(page, theme, combo, logo) {
  // Navigate to mockup page
  await page.goto(CONFIG.mockupUrl, { waitUntil: 'networkidle0' });

  // Wait for page to load
  await page.waitForSelector('.controls', { timeout: 10000 });

  // Set theme
  await page.evaluate((themeName) => {
    const btn = document.querySelector(`[data-theme="${themeName}"]`);
    if (btn) btn.click();
  }, theme.name);

  // Wait for transition
  await new Promise(resolve => setTimeout(resolve, 500));

  // Set URL
  await page.evaluate((url) => {
    document.getElementById('url').value = url;
    // Trigger change event
    document.getElementById('url').dispatchEvent(new Event('input', { bubbles: true }));
  }, CONFIG.targetUrl);

  // Wait for iframe reload
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Set logo
  await page.evaluate((logoText, logoColor) => {
    const logoInput = document.getElementById('logoText');
    const colorInput = document.getElementById('logoColor');
    logoInput.value = logoText;
    colorInput.value = logoColor;
    logoInput.dispatchEvent(new Event('input', { bubbles: true }));
    colorInput.dispatchEvent(new Event('input', { bubbles: true }));
  }, logo.text, logo.color);

  // Toggle devices
  const deviceMap = {
    'desktop': 'showDesktop',
    'laptop': 'showLaptop',
    'tablet': 'showTablet',
    'phone': 'showPhone',
    'watch': 'showWatch'
  };

  // First uncheck all
  ['showDesktop', 'showLaptop', 'showTablet', 'showPhone', 'showWatch'].forEach(id => {
    page.evaluate((cbId) => {
      const cb = document.getElementById(cbId);
      if (cb && cb.checked) cb.click();
    }, id);
  });

  // Then check only the ones we want
  combo.devices.forEach(device => {
    const checkboxId = deviceMap[device];
    if (checkboxId) {
      await page.evaluate((cbId) => {
        const cb = document.getElementById(cbId);
        if (cb && !cb.checked) cb.click();
      }, checkboxId);
    }
  });

  // Set laptop/tablet/phone models
  if (combo.devices.includes('laptop')) {
    await page.evaluate(() => {
      document.getElementById('laptopModel').value = 'macbook-pro';
      document.getElementById('laptopModel').dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  if (combo.devices.includes('tablet')) {
    await page.evaluate(() => {
      document.getElementById('tabletModel').value = 'ipad';
      document.getElementById('tabletModel').dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  if (combo.devices.includes('phone')) {
    await page.evaluate(() => {
      document.getElementById('phoneModel').value = 'iphone14';
      document.getElementById('phoneModel').dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  // Wait for everything to render
  await new Promise(resolve => setTimeout(resolve, 3000));
}

/**
 * Take screenshot of the mockup container
 */
async function takeScreenshot(page, outputPath) {
  // Get mockup container dimensions
  const dimensions = await page.evaluate(() => {
    const container = document.querySelector('.mockup-container');
    const rect = container.getBoundingClientRect();
    return {
      x: rect.left + window.scrollX,
      y: rect.top + window.scrollY,
      width: rect.width,
      height: rect.height
    };
  });

  console.log(`📸 Capturing: ${outputPath}`);
  console.log(`   Dimensions: ${dimensions.width}x${dimensions.height}`);

  await page.screenshot({
    path: outputPath,
    ...CONFIG.screenshot,
    clip: {
      x: Math.floor(dimensions.x),
      y: Math.floor(dimensions.y),
      width: Math.ceil(dimensions.width),
      height: Math.ceil(dimensions.height)
    }
  });

  console.log(`   ✅ Saved`);

  return { width: dimensions.width, height: dimensions.height };
}

/**
 * Main export function
 */
async function exportAll() {
  console.log('🚀 Starting Mockup Export\n');
  console.log('Configuration:');
  console.log(`  Target URL: ${CONFIG.targetUrl}`);
  console.log(`  Output Dir: ${CONFIG.outputDir}`);
  console.log(`  Themes: ${THEMES.length}`);
  console.log(`  Combinations: ${DEVICE_COMBINATIONS.length}`);
  console.log(`  Logo options: ${LOGO_OPTIONS.length}`);
  console.log(`  Total exports: ${THEMES.length * DEVICE_COMBINATIONS.length * LOGO_OPTIONS.length}\n`);

  ensureDir(CONFIG.outputDir);

  let browser;
  try {
    console.log('🌐 Launching browser...');
    browser = await puppeteer.launch({
      ...CONFIG.browserOptions,
      // Uncomment for debugging
      // headless: false,
      // devtools: true,
    });

    const page = await browser.newPage();

    // Set viewport to large enough to capture everything
    await page.setViewport({ width: 2000, height: 3000 });

    let exportCount = 0;
    const results = [];

    // Loop through all combinations
    for (const theme of THEMES) {
      for (const combo of DEVICE_COMBINATIONS) {
        for (const logo of LOGO_OPTIONS) {
          const filename = generateFilename(theme, combo, logo);
          const outputPath = path.join(CONFIG.outputDir, filename);

          console.log(`\n📦 Exporting: ${filename}`);

          try {
            await configurePage(page, theme, combo, logo);
            const dims = await takeScreenshot(page, outputPath);

            results.push({
              filename,
              theme: theme.name,
              combination: combo.name,
              logo: logo.text || 'none',
              dimensions: dims,
              size: fs.statSync(outputPath).size
            });

            exportCount++;
          } catch (error) {
            console.error(`   ❌ Failed: ${error.message}`);
          }

          // Small delay between exports
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
    }

    // Summary
    console.log('\n' + '='.repeat(60));
    console.log('✅ EXPORT COMPLETE');
    console.log('='.repeat(60));
    console.log(`Total exported: ${exportCount} files`);
    console.log(`Location: ${CONFIG.outputDir}/`);
    console.log(`Total size: ${(results.reduce((acc, r) => acc + r.size, 0) / 1024 / 1024).toFixed(2)} MB\n`);

    console.log('📊 Exported Files:');
    results.forEach(r => {
      console.log(`  ${r.filename} (${(r.size / 1024).toFixed(1)} KB)`);
    });

    console.log('\n🎉 Ready to upload to Freepik!');

  } catch (error) {
    console.error('\n❌ EXPORT FAILED:', error);
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
      console.log('\n🌐 Browser closed');
    }
  }
}

// Run export
exportAll().catch(console.error);
