/**
 * Pure helpers that derive everything an article needs from its raw data in
 * src/data/articles.js. Authors only write: title, date, image, content
 * (markdown) and optionally references. Everything else is derived here.
 */

const EXCERPT_MAX_LENGTH = 220;

/** "Hello, World!" -> "hello-world" */
export function slugify(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

/** Explicit `slug` wins, otherwise it is derived from the title. */
export function getArticleSlug(article) {
    return article.slug || slugify(article.title);
}

export function getArticlePath(article) {
    return `/articles/${getArticleSlug(article)}`;
}

export function findArticleBySlug(articles, slug) {
    return articles.find(article => getArticleSlug(article) === slug) || null;
}

/** Images are stored by filename (served from /public); make them root-absolute. */
export function resolveImage(image) {
    if (!image) return null;
    if (/^(https?:)?\/\//.test(image) || image.startsWith("/")) return image;
    return `/${image}`;
}

/** Removes inline markdown syntax so text can be shown as a plain preview. */
function stripMarkdown(text) {
    return text
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/[*_`>#]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

/** First real paragraph of the markdown (skips headings, lists), shortened for a card. */
export function getExcerpt(content, maxLength = EXCERPT_MAX_LENGTH) {
    const firstParagraph = content
        .split(/\n\s*\n/)
        .map(block => block.trim())
        .find(block => block && !/^(#|[-*+]\s|\d+\.\s)/.test(block));

    const plain = stripMarkdown(firstParagraph || "");
    if (plain.length <= maxLength) return plain;
    return plain.slice(0, maxLength).replace(/\s+\S*$/, "") + "…";
}
