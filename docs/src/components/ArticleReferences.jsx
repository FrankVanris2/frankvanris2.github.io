import React from "react";

/** Numbered list of sources. Each reference is { title, url }. Renders nothing when empty. */
const ArticleReferences = ({ references = [] }) => {
    if (references.length === 0) return null;

    return (
        <section className="article-references" aria-labelledby="article-references-title">
            <h2 id="article-references-title">References</h2>
            <ol>
                {references.map(({ title, url }) => (
                    <li key={url}>
                        <a href={url} target="_blank" rel="noopener noreferrer">{title}</a>
                    </li>
                ))}
            </ol>
        </section>
    );
};

export default ArticleReferences;
