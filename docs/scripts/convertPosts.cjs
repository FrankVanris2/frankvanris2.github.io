/**
 * Script to convert legacy updates.js posts to markdown files
 * Run with: node scripts/convertPosts.cjs
 */

const fs = require('fs');
const path = require('path');

// Manually copied updates data (since we can't easily import on Windows)
// This will be populated below

const updates = [
    {
        id: 35,
        date: "12/09/2026",
        title: "Washington State Adventures!",
        content: [
            "Hey everyone! I'm back from my 2-week trip to Washington State, and wow, what an amazing time it was! I spent most of my time at my mom and dad's place, but I made sure to make the most of every single day. Throughout my stay, I explored different parts of Seattle—revisiting some of my favorite spots like the Pike Market, the Harbor, and I even got to attend my first ever WNBA game! A friend of mine had free tickets and invited me along, which was honestly such a cool experience.",
            "Almost every day I planned specific events and date nights with my girlfriend, along with hanging out with my friends. It was really special getting to spend quality time with everyone I care about. Beyond Seattle, I also revisited places like Snohomish and Bellevue—areas where I lived for most of my life. There's something nostalgic about walking through familiar streets and remembering all the memories tied to those places, especially after living in Washington State for 20 years.",
            "Within the first week of my trip, I made it my personal goal to go fishing. I knew it would be a long while before I'd have the opportunity to do that again, especially since I haven't found the time to go fishing here in the Netherlands yet. Though I definitely plan to at some point! There was also this huge party that I attended, hosted by an amazing friend of mine. And let me tell you, seeing the nightlife of Seattle was absolutely incredible—it's something I won't forget anytime soon.",
            "Overall, it was a fantastic trip filled with great memories. Now that I'm back, I'm ready to dive back into my projects and work. I'll have more updates for you all soon. Tot weekend allemaal!"
        ],
        image: "SeattleNightLife.jpeg"
    }
    // Note: Only converting post 35 as an example
    // You can add more posts from updates.js manually if needed
];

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
  console.log(`\n📝 Note: This script only converted a sample post.`);
  console.log(`   To convert all posts, copy them from src/data/updates.js`);
  console.log(`   into the 'updates' array in this script.`);
}

// Run the conversion
convertAllPosts();
