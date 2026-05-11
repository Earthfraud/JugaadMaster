// ===== BUILD SCRIPT =====
// Copies all web files to the www/ directory for Capacitor
const fs = require('fs');
const path = require('path');

const SRC = __dirname;
const DEST = path.join(__dirname, 'www');

// Files to copy to www/
const FILES = [
  'index.html',
  'auth.html',
  'style.css',
  'auth.css',
  'app.js',
  'auth.js',
  'engine.js',
  'scanner.js',
  'projects-data.js',
  'firebase-config.js',
];

// Create www directory
if (!fs.existsSync(DEST)) {
  fs.mkdirSync(DEST, { recursive: true });
}

// Copy files
FILES.forEach(file => {
  const src = path.join(SRC, file);
  const dest = path.join(DEST, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`  ✓ ${file}`);
  } else {
    console.log(`  ✗ ${file} (not found, skipped)`);
  }
});

console.log(`\n✅ Build complete! Files copied to www/`);
console.log('Run "npx cap copy" to sync with Android project.');
