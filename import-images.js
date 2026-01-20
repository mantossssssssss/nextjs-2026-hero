const fs = require('fs');
const path = require('path');

const SOURCE_DIR = '../immagini';
const TARGET_DIR = './public/images/sequence';

if (!fs.existsSync(TARGET_DIR)) {
    fs.mkdirSync(TARGET_DIR, { recursive: true });
}

const files = fs.readdirSync(SOURCE_DIR)
    .filter(f => f.endsWith('.jpg') || f.endsWith('.png') || f.endsWith('.webp'));

console.log(`Found ${files.length} files.`);

// Sort files. Assuming format frame_XXX_...
// We extract the number.
const sortedFiles = files.sort((a, b) => {
    const numA = parseInt(a.match(/frame_(\d+)/)?.[1] || '0');
    const numB = parseInt(b.match(/frame_(\d+)/)?.[1] || '0');
    return numA - numB;
});

sortedFiles.forEach((file, index) => {
    const ext = path.extname(file);
    // 1-based index string (001, 002...)
    const newName = `frame-${String(index + 1).padStart(3, '0')}${ext}`;

    fs.copyFileSync(
        path.join(SOURCE_DIR, file),
        path.join(TARGET_DIR, newName)
    );
    // console.log(`Copied ${file} -> ${newName}`);
});

console.log(`Successfully imported ${sortedFiles.length} frames to ${TARGET_DIR}`);
