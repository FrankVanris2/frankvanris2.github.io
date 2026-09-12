/**
 * Script to convert legacy updates.js posts to markdown files
 * Run with: node scripts/convertPostsToMarkdown.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import the legacy updates
const updatesPath = path.join(__dirname, '../src/data/updates.js');
const updatesModule = await import(updatesPath);
const updates = updatesModule.updates;

// Output directory for markdown files
const outputDir = path.join(__dirname, '../src/data/posts');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

/**
 * Convert date from DD/MM/YYYY to YYYY-MM-DD for filename
 */
function convertDateForFilename(dateStr) {
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    const [day, month, year] = parts;
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }
  return '2026-01-01'; // fallback
}

/**
 * Create a URL-friendly slug from title
 */
function createSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Convert a single post to markdown format
 */
function convertPostToMarkdown(post) {
  const { id, date, title, content, image } = post;

  // Create frontmatter
  const frontmatter = `---
id: ${id}
date: "${date}"
title: "${title}"
image: ${image ? `"${image}"` : 'null'}
---`;

  // Join content paragraphs with double newlines
  const contentStr = Array.isArray(content)
    ? content.join('\n\n')
    : content;

  return `${frontmatter}\n\n${contentStr}\n`;
}

/**
 * Main conversion function
 */
function convertAllPosts() {
  console.log(`Converting ${updates.length} posts to markdown...`);

  let converted = 0;
  let skipped = 0;

  updates.forEach(post => {
    const dateForFile = convertDateForFilename(post.date);
    const slug = createSlug(post.title);
    const filename = `${dateForFile}-${slug}.md`;
    const filepath = path.join(outputDir, filename);

    // Check if file already exists
    if (fs.existsSync(filepath)) {
      console.log(`⏭️  Skipped (exists): ${filename}`);
      skipped++;
      return;
    }

    // Convert and write
    const markdown = convertPostToMarkdown(post);
    fs.writeFileSync(filepath, markdown, 'utf-8');
    console.log(`✅ Converted: ${filename}`);
    converted++;
  });

  console.log(`\n✨ Conversion complete!`);
  console.log(`   ${converted} posts converted`);
  console.log(`   ${skipped} posts skipped (already exist)`);
  console.log(`\n📁 Files location: ${outputDir}`);
}

// Run the conversion
convertAllPosts();
