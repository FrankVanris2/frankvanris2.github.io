/**
 * Vite plugin: link-preview (Open Graph) tags for every page.
 *
 * Link-preview crawlers (Slack, Discord, iMessage, LinkedIn, X...) do not run
 * JavaScript, so tags set by React never reach them. After the build this plugin
 * writes a real HTML file per route (dist/articles/<slug>/index.html, ...) from
 * the built dist/index.html, swapping in that page's title/description/image.
 *
 * It also writes dist/404.html, so GitHub Pages serves the SPA for deep links
 * instead of its own 404 page.
 *
 * New articles need no extra work: they are read from src/data/articles.js.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

export const SITE_URL = "https://frankvanris2.github.io";
const SITE_NAME = "Frank Van Ris";
const DEFAULT_DESCRIPTION =
    "Frank Van Ris - robotics, electronics and code. Projects, experience and blog posts.";
const DEFAULT_IMAGE = "profile.jpg";

const START = "<!-- META:START -->";
const END = "<!-- META:END -->";

const STATIC_PAGES = [
    { path: "/about_me", title: "About Me", description: "Who I am, where I come from and what I'm working on." },
    { path: "/experience", title: "Experience", description: "My education and work experience." },
    { path: "/projects", title: "Projects", description: "Robotics, game and software projects I've built." },
    { path: "/weekly_updates", title: "Blogs", description: "Weekly updates and articles on software development." },
    { path: "/pong", title: "Pong", description: "Play Pong in the browser." },
];

const escapeAttr = (value) =>
    String(value)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

/** Filename in /public (or a full URL) -> absolute URL, with spaces etc. encoded. */
const absoluteImage = (image) => {
    if (/^https?:\/\//.test(image)) return image;
    return `${SITE_URL}/${encodeURI(image.replace(/^\//, ""))}`;
};

function buildMetaBlock({ title, description, url, image, type }) {
    const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;
    const tags = [
        `<title>${escapeAttr(fullTitle)}</title>`,
        `<meta name="description" content="${escapeAttr(description)}" />`,
        `<link rel="canonical" href="${url}" />`,
        `<meta property="og:site_name" content="${SITE_NAME}" />`,
        `<meta property="og:type" content="${type}" />`,
        `<meta property="og:title" content="${escapeAttr(title)}" />`,
        `<meta property="og:description" content="${escapeAttr(description)}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:image" content="${absoluteImage(image)}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
        `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
        `<meta name="twitter:image" content="${absoluteImage(image)}" />`,
    ];
    return `${START}\n    ${tags.join("\n    ")}\n    ${END}`;
}

function writePage(distDir, template, routePath, meta) {
    const block = buildMetaBlock(meta);
    const html = template.replace(new RegExp(`${START}[\\s\\S]*?${END}`), () => block);
    const target = path.join(distDir, routePath, "index.html");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);
}

export default function prerenderMeta() {
    let outDir = "dist";
    let root = process.cwd();

    return {
        name: "prerender-meta",
        apply: "build",
        configResolved(config) {
            outDir = path.resolve(config.root, config.build.outDir);
            root = config.root;
        },
        async closeBundle() {
            const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
            if (!template.includes(START)) {
                this.warn(`index.html has no ${START} marker; skipping per-page meta tags.`);
                return;
            }

            // Plain ES modules with no JSX, so they can be imported straight from Node.
            const load = (rel) => import(pathToFileURL(path.join(root, rel)).href);
            const { articles } = await load("src/data/articles.js");
            const { getArticleSlug, getExcerpt } = await load("src/utils/articleUtils.js");

            for (const page of STATIC_PAGES) {
                writePage(outDir, template, page.path, {
                    title: page.title,
                    description: page.description,
                    url: `${SITE_URL}${page.path}`,
                    image: DEFAULT_IMAGE,
                    type: "website",
                });
            }

            for (const article of articles) {
                const slug = getArticleSlug(article);
                writePage(outDir, template, `/articles/${slug}`, {
                    title: article.title,
                    description: getExcerpt(article.content, 200),
                    url: `${SITE_URL}/articles/${slug}`,
                    image: article.image || DEFAULT_IMAGE,
                    type: "article",
                });
            }

            // GitHub Pages serves 404.html for unknown paths; the SPA then handles the route.
            fs.copyFileSync(path.join(outDir, "index.html"), path.join(outDir, "404.html"));
            console.log(`prerender-meta: wrote ${STATIC_PAGES.length + articles.length} pages + 404.html`);
        },
    };
}
