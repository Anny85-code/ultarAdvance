import React, { useState, useEffect } from "react";
import { ClipLoader } from "react-spinners";
import styles from "./News.module.scss";
import defaultImage from "../../../src/assets/anews.jpg";
import logo from "../../../src/assets/a12.png";
import BannerHead from "../../../src/utility/bannerHead";

const NewsFetch = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const stripHtml = (html) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

function NewsCardImage({ article, defaultImage }) {
  const [src, setSrc] = React.useState(article.image || defaultImage);

  const getCredit = (isFallback = false) => ({
    creator: isFallback ? article.fallbackCredit : article.imageCredit,

    creatorUrl: isFallback ? article.fallbackCreditUrl : article.imageCreditUrl,

    sourceUrl: isFallback ? article.fallbackSourceUrl : article.imageSourceUrl,

    license: isFallback ? article.fallbackLicense : article.imageLicense,

    licenseUrl: isFallback
      ? article.fallbackLicenseUrl
      : article.imageLicenseUrl,
  });

  const [credit, setCredit] = React.useState(
    article.imageKind === "illustrative" ? getCredit() : null,
  );

  const handleError = () => {
    // Try the stock image if the publisher image fails
    if (article.fallbackImage && src !== article.fallbackImage) {
      setSrc(article.fallbackImage);
      setCredit(getCredit(true));
      return;
    }

    // Finally use your default image
    setSrc(defaultImage);
    setCredit(null);
  };

  return (
    <div>
      <img
        src={src}
        alt={article.title || "Construction news"}
        className={styles.img}
        onError={handleError}
      />

      {credit && (
        <p className={styles.image_Illustrative}>
          Illustrative photo:{" "}
          {credit.creatorUrl ? (
            <a
              href={credit.creatorUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {credit.creator}
            </a>
          ) : (
            credit.creator
          )}
          {credit.sourceUrl && (
            <>
              {" "}
              ·{" "}
              <a
                href={credit.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source
              </a>
            </>
          )}
          {credit.licenseUrl && (
            <>
              {" "}
              ·{" "}
              <a
                href={credit.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Licence: {credit.license?.toUpperCase()}
              </a>
            </>
          )}
        </p>
      )}
    </div>
  );
}


  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/news");

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        setArticles(data.articles || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className={styles.spinnerContainer}>
        <ClipLoader color="#3498db" size={50} />
        <p>Loading...</p>
      </div>
    );
  }
  if (error) return <p>Error: {error}</p>;

  function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(date);
  }

  return (
    <div className={styles.main}>
      <BannerHead
        mainClass={styles.mainBanner}
        innerClass={styles.innerBanner}
        text="KEEP UP WITH US"
      />

      <div className={styles.logo}>
        <img src={logo} alt="logo" />

        <p>
          Ultra<span>Advance</span>
        </p>

        <h5>Integrated Services Limited</h5>
      </div>

      {loading && (
        <div className={styles.spinnerContainer}>
          <ClipLoader color="#3498db" size={50} />
          <p>Loading...</p>
        </div>
      )}

      {error && <p>Error: {error}</p>}

      {!loading && !error && (
        <div className={styles.cont}>
          {articles.slice(0, 20).map((article, index) => (
            <div
              key={article.guid || article.link || index}
              className={styles.card}
            >

              <NewsCardImage article={article} defaultImage={defaultImage} />

              <div className={styles.content}>
                <p className={styles.date}>{formatDate(article.pubDate)}</p>

                <h2 className={styles.title}>{article.title}</h2>

                <p className={styles.des}>
                  {stripHtml(article.content || article.description || "")}
                </p>

                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read more
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NewsFetch;
