import React from "react";
import { Link } from "react-router-dom";
import { getArticlePath, getExcerpt, resolveImage } from "../utils/articleUtils";
import "../styles/ArticleCard.css";

/** Preview of an article. "Read More" opens the article's own page. */
const ArticleCard = ({ article }) => {
    const { title, date, content, image } = article;
    const imageSrc = resolveImage(image);

    return (
        <div className="article-card">
            {imageSrc && <img src={imageSrc} alt={title} className="article-image" loading="lazy" />}
            <h2>{title}</h2>
            <h3>{date}</h3>
            <p>{getExcerpt(content)}</p>
            <Link to={getArticlePath(article)} className="read-more-btn">
                Read More
            </Link>
        </div>
    );
};

export default ArticleCard;
