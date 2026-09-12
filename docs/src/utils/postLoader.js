/**
 * Utility to load and parse markdown blog posts
 * This eliminates the need to manually edit updates.js for each new post
 *
 * To add a new post:
 * 1. Create a new .md file in src/data/posts/
 * 2. Use the frontmatter format shown in the example posts
 * 3. The post will automatically appear on your blog
 */

// Import all markdown files from the posts directory
const postFiles = import.meta.glob('../data/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
});

/**
 * Parse frontmatter from markdown content
 * @param {string} content - Raw markdown content with frontmatter
 * @returns {Object} - Parsed frontmatter and content
 */
function parseFrontmatter(content) {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    console.warn('No frontmatter found in markdown file');
    return { metadata: {}, content: content };
  }

  const frontmatter = match[1];
  const markdownContent = match[2];

  // Parse YAML-like frontmatter
  const metadata = {};
  frontmatter.split('\n').forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > -1) {
      const key = line.substring(0, colonIndex).trim();
      let value = line.substring(colonIndex + 1).trim();

      // Handle null values
      if (value === 'null') {
        value = null;
      }
      // Remove quotes from string values
      else if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1);
      }

      // Convert to number if applicable
      if (key === 'id' && !isNaN(value)) {
        value = parseInt(value, 10);
      }

      metadata[key] = value;
    }
  });

  return { metadata, content: markdownContent.trim() };
}

/**
 * Load all blog posts from markdown files
 * @returns {Array} - Array of post objects sorted by ID (newest first)
 */
export function loadPosts() {
  const posts = [];

  Object.entries(postFiles).forEach(([path, content]) => {
    const { metadata, content: markdownContent } = parseFrontmatter(content);

    // Split content by double newlines to create paragraphs
    const paragraphs = markdownContent
      .split('\n\n')
      .map(p => p.replace(/\n/g, ' ').trim())
      .filter(p => p.length > 0);

    posts.push({
      id: metadata.id,
      date: metadata.date,
      title: metadata.title,
      image: metadata.image || null,
      content: paragraphs,
      // Keep raw markdown for potential future use
      _raw: markdownContent
    });
  });

  // Sort by ID descending (newest first)
  return posts.sort((a, b) => b.id - a.id);
}

/**
 * Get a single post by ID
 * @param {number} id - Post ID
 * @returns {Object|null} - Post object or null if not found
 */
export function getPostById(id) {
  const posts = loadPosts();
  return posts.find(post => post.id === id) || null;
}
