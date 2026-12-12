import React from "react";
import { Link, useParams } from "react-router-dom";
import { articles } from "../data/articles";
import { findArticleBySlug, resolveImage } from "../utils/articleUtils";
import MarkdownContent from "../components/MarkdownContent";
import ArticleReferences from "../components/ArticleReferences";
import "../styles/ArticlePage.css";

const ArticlePage = () => {
    const { slug } = useParams();
    const article = findArticleBySlug(articles, slug);

    if (!article) {
        return (
            <main className="article-page">
                <h1>Article not found</h1>
                <Link to="/weekly_updates" className="article-back-link">← Back to Blogs</Link>
            </main>
        );
    }

    const image = resolveImage(article.image);

    return (
        <main className="article-page">
            <Link to="/weekly_updates" className="article-back-link">← Back to Blogs</Link>
            <h1>{article.title}</h1>
            <p className="article-date">{article.date}</p>
            {image && <img src={image} alt={article.title} className="article-page-image" />}
            <div className="article-body">
                <MarkdownContent>{article.content}</MarkdownContent>
            </div>
            <ArticleReferences references={article.references} />
        </main>
    );
};

export default ArticlePage;
