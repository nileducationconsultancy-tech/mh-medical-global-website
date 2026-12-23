import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const servicePath = path.resolve(__dirname, '../src/services/googleSheetService.js');
const envPath = path.resolve(__dirname, '../.env');

const WEBHOOK_URL = process.argv[2] || process.env.VITE_GOOGLE_SHEET_WEBHOOK_URL || '';

if (!WEBHOOK_URL) {
  console.error('Usage: node scripts/set-google-sheet-webhook.mjs <GOOGLE_APPS_SCRIPT_WEBHOOK_URL>');
  process.exit(1);
}

let serviceCode = fs.readFileSync(servicePath, 'utf8');

if (!serviceCode.includes('const DEFAULT_WEBHOOK_URL')) {
  serviceCode = serviceCode.replace(
    'const DEFAULT_WEBHOOK_STORAGE_KEY =',
    `const DEFAULT_WEBHOOK_URL = "${WEBHOOK_URL}";\nconst DEFAULT_WEBHOOK_STORAGE_KEY =`
  );
  serviceCode = serviceCode.replace(
    /import\.meta\.env\.VITE_GOOGLE_SHEET_WEBHOOK_URL\s*\|\|\s*""/,
    `import.meta.env.VITE_GOOGLE_SHEET_WEBHOOK_URL || DEFAULT_WEBHOOK_URL`
  );
  fs.writeFileSync(servicePath, serviceCode, 'utf8');
  console.log('[Update] googleSheetService.js updated with default webhook URL.');
}

// Write .env
fs.writeFileSync(envPath, `VITE_GOOGLE_SHEET_WEBHOOK_URL=${WEBHOOK_URL}\n`, 'utf8');
console.log('[Update] frontend/.env created with VITE_GOOGLE_SHEET_WEBHOOK_URL.');
