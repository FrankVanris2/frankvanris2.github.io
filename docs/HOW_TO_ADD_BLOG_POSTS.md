# How to Add New Blog Posts

Your website now supports **Markdown-based blog posts**! This means you can add new posts without touching any code.

## Quick Start - Adding a New Post

### Step 1: Create a New Markdown File

Navigate to `src/data/posts/` and create a new file:
- Name format: `YYYY-MM-DD-your-title.md`
- Example: `2026-09-19-weekend-update.md`

### Step 2: Copy This Template

```markdown
---
id: 36
date: "19/09/2026"
title: "Your Post Title Here"
image: "YourImage.jpeg"
---

Your first paragraph goes here. Write naturally, just like you would in a text editor.

Your second paragraph with more details about your week, projects, or whatever you want to share.

Final paragraph to wrap things up. Tot weekend allemaal!
```

### Step 3: Fill in Your Content

- **id**: Increment from the last post (check existing files for the highest number)
- **date**: Use format `"DD/MM/YYYY"`
- **title**: Your blog post title
- **image**: Filename from `/public/` directory (or use `null` if no image)

### Step 4: Add Image (Optional)

1. Place your image file in the `/public/` directory
2. Reference it by name in the frontmatter: `image: "MyPhoto.jpeg"`

### Step 5: Commit and Deploy

```bash
git add .
git commit -m "Add new blog post"
git push
npm run deploy
```

**That's it!** Your post will appear automatically on your blog page.

---

## Important Notes

### Frontmatter Format
The section between `---` markers is called "frontmatter" and must follow this exact format:
- Use `key: value` format
- Strings should be in quotes: `title: "My Title"`
- Numbers don't need quotes: `id: 36`
- Use `null` for no image: `image: null`

### Paragraph Formatting
- Separate paragraphs with **blank lines** (double newline)
- Each paragraph becomes a separate text block on your site
- Markdown formatting works: `**bold**`, `*italic*`
- HTML also works: `<strong>bold</strong>`

### Images Location
- All images must be in `/public/` directory
- Reference by filename only: `"Seattle.jpeg"` not `"/public/Seattle.jpeg"`
- Supported formats: `.jpg`, `.jpeg`, `.png`, `.gif`

---

## Example: Complete Blog Post

File: `src/data/posts/2026-09-19-my-weekend.md`

```markdown
---
id: 36
date: "19/09/2026"
title: "Amazing Weekend in Amsterdam"
image: "Amsterdam.jpeg"
---

Hey everyone! This past weekend I visited Amsterdam and it was incredible. The canals, the museums, and the atmosphere were all amazing.

I spent most of my time exploring the Rijksmuseum and walking around the Jordaan district. The weather was perfect for cycling, so I rented a bike and explored the city like a local.

Overall it was a fantastic trip. Can't wait to go back soon! Tot weekend allemaal!
```

---

## Troubleshooting

### My post isn't showing up
- Check that the file is in `src/data/posts/`
- Verify the frontmatter format is correct (especially the `---` markers)
- Make sure the `id` is unique
- Run `npm run dev` locally to see any errors

### Image not loading
- Confirm the image is in `/public/` directory
- Check the filename spelling exactly matches
- Image filename is case-sensitive

### Build errors
- Ensure frontmatter has all required fields: `id`, `date`, `title`
- Check that there are no typos in the frontmatter keys
- Make sure quotes are properly closed

---

## Legacy Method (Still Works)

You can still add posts the old way by editing `src/data/updates.js`. However, the markdown method is much easier and recommended for all new posts.

If markdown posts exist, they take priority over `updates.js` entries.

---

## Benefits of Markdown Posts

✅ No code editing required
✅ Just drop a file in a folder
✅ Easy to write and read
✅ Version controlled with git
✅ Completely free (no external services)
✅ Works perfectly with GitHub Pages

Enjoy your new markdown-powered blog! 🎉
