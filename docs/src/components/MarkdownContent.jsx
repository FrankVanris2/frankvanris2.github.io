import React from "react";
import ReactMarkdown from "react-markdown";

const isExternal = (href = "") => /^(https?:)?\/\//.test(href);

/** External links open in a new tab; everything else renders as normal. */
const markdownComponents = {
    a: ({ href, children }) => (
        <a
            href={href}
            {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
            {children}
        </a>
    ),
};

/** Renders a markdown string (**bold**, *italic*, ## headings, lists, links). */
const MarkdownContent = ({ children }) => (
    <ReactMarkdown components={markdownComponents}>{children}</ReactMarkdown>
);

export default MarkdownContent;
