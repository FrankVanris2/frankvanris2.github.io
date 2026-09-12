# Blog Posts Directory

This directory contains blog posts in Markdown format. Each post is automatically loaded and displayed on your website.

## How to Add a New Blog Post

### Option 1: Create a Markdown File (Recommended)

1. Create a new `.md` file in this directory
2. Name it with the format: `YYYY-MM-DD-title-slug.md`
3. Add frontmatter and content following this template:

```markdown
---
id: 36
date: "19/09/2026"
title: "My Amazing Week"
image: "my-photo.jpg"
---

First paragraph goes here. This will be your opening paragraph.

Second paragraph with more details about your week.

Third paragraph to wrap things up. Tot weekend allemaal!
```

### Option 2: Continue Using `src/data/updates.js`

The old method still works! If markdown files exist, they take priority. Otherwise, the system falls back to `updates.js`.

## Frontmatter Fields

- **id** (required): Unique number, increment from the last post
- **date** (required): Format `"DD/MM/YYYY"`
- **title** (required): Post title
- **image** (optional): Image filename from `/public/` directory (or `null`)

## Adding Images

1. Place your image in `/public/`
2. Reference it by filename only in the frontmatter (e.g., `"MyImage.jpeg"`)
3. The system automatically loads it from the public directory

## Tips

- Each paragraph should be separated by a blank line (double newline)
- You can use **bold** and other markdown formatting
- HTML like `<strong>text</strong>` works too
- Keep the frontmatter format exactly as shown

## Example File Structure

```
src/data/posts/
├── 2026-09-12-washington-state-adventures.md
├── 2026-09-19-my-next-post.md
└── 2026-09-26-another-update.md
```

---

**That's it!** Just drop a new `.md` file in this folder and your blog post will appear automatically. No code changes needed!
