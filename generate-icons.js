const fs = require('fs');

// 1x1 transparent PNG base64
const base64Png = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
const buffer = Buffer.from(base64Png, 'base64');

fs.writeFileSync('public/icons/icon-192x192.png', buffer);
fs.writeFileSync('public/icons/icon-512x512.png', buffer);

console.log('Icons generated.');
