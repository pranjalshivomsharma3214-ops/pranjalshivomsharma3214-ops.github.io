const fs = require('fs');
const path = require('path');

const appDir = path.join(process.cwd(), 'android', 'app', 'src', 'main');
const manifestPath = path.join(appDir, 'AndroidManifest.xml');
const stringsPath = path.join(appDir, 'res', 'values', 'strings.xml');
const appId = 'ca-app-pub-6903707958680145~9104425168';

if (!fs.existsSync(manifestPath)) throw new Error('AndroidManifest.xml not found');
let manifest = fs.readFileSync(manifestPath, 'utf8');
if (!manifest.includes('com.google.android.gms.ads.APPLICATION_ID')) {
  manifest = manifest.replace('</application>', '    <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="@string/admob_app_id" />\n    </application>');
}
fs.writeFileSync(manifestPath, manifest);

fs.mkdirSync(path.dirname(stringsPath), { recursive: true });
let strings = fs.existsSync(stringsPath) ? fs.readFileSync(stringsPath, 'utf8') : '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n</resources>\n';
if (!strings.includes('name="admob_app_id"')) {
  strings = strings.replace('</resources>', '    <string name="admob_app_id">' + appId + '</string>\n</resources>');
}
fs.writeFileSync(stringsPath, strings);
console.log('Configured KaamKit AdMob application ID.');
