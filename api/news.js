const Parser = require("rss-parser");

const parser = new Parser({
  timeout: 12000,
  customFields: {
    item: ["media:content", "media:thumbnail", "content:encoded"],
  },
});

// ==================================================
// 1. NEWS SEARCH QUERIES
// ==================================================

const NEWS_QUERIES = [
  "Nigeria civil engineering",
  "Nigeria road construction",
  "Nigeria infrastructure projects",
  "Nigeria building construction",
  "World Bank Nigeria infrastructure",
  "civil engineering construction technology",
];

// ==================================================
// 2. CONSTRUCTION IMAGE CATEGORIES
// ==================================================

const IMAGE_QUERIES = {
  road: {
    query: "road construction asphalt highway paving",
    keywords: [
      "road",
      "highway",
      "asphalt",
      "paving",
      "pavement",
      "roadworks",
      "road construction",
    ],
  },

  bridge: {
    query: "bridge construction civil engineering",
    keywords: [
      "bridge",
      "bridges",
      "viaduct",
      "overpass",
      "bridge construction",
    ],
  },

  drainage: {
    query: "drainage construction culvert stormwater",
    keywords: ["drainage", "culvert", "stormwater", "sewer", "canal", "drain"],
  },

  building: {
    query: "building construction concrete structural engineering",
    keywords: [
      "building construction",
      "building site",
      "concrete",
      "architecture",
      "structural engineering",
      "construction",
    ],
  },

  industrial: {
    query: "industrial construction refinery pipeline",
    keywords: [
      "refinery",
      "oil refinery",
      "pipeline",
      "industrial",
      "industrial plant",
      "oil and gas",
      "factory",
      "power plant",
    ],
  },

  construction: {
    query: "civil engineering construction site equipment",
    keywords: [
      "civil engineering",
      "construction site",
      "construction equipment",
      "excavator",
      "crane",
      "concrete work",
      "building site",
      "construction",
    ],
  },
};

// ==================================================
// 3. GENERAL UTILITIES
// ==================================================

function validUrl(value, baseUrl) {
  if (!value || typeof value !== "string") {
    return null;
  }

  try {
    const url = new URL(value.trim(), baseUrl);

    if (!["http:", "https:"].includes(url.protocol)) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

function getAttribute(tag, attribute) {
  const regex = new RegExp(
    `\\b${attribute}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    "i",
  );

  const match = tag.match(regex);

  return match?.[1] || match?.[2] || match?.[3] || "";
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 7000) {
  const controller = new AbortController();

  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });

    const text = await response.text();

    return { response, text };
  } finally {
    clearTimeout(timer);
  }
}

// ==================================================
// 4. RESOLVE GOOGLE NEWS LINKS
// ==================================================

async function resolveGoogleNewsUrl(articleUrl) {
  try {
    const parsed = new URL(articleUrl);

    if (parsed.hostname !== "news.google.com") {
      return articleUrl;
    }

    const match = parsed.pathname.match(
      /\/(?:rss\/)?articles\/([^/]+)|\/read\/([^/]+)/,
    );

    const articleId = match?.[1] || match?.[2];

    if (!articleId) {
      return null;
    }

    const googleUrl = `https://news.google.com/rss/articles/${articleId}`;

    const { response, text: html } = await fetchWithTimeout(
      googleUrl,
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          Cookie: "CONSENT=PENDING+987; SOCS=CAI",
          "Accept-Language": "en-NG,en;q=0.9",
        },
      },
      7000,
    );

    if (!response.ok) return null;

    // Sometimes Google redirects directly
    if (response.url) {
      const finalUrl = new URL(response.url);

      if (finalUrl.hostname !== "news.google.com") {
        return validUrl(response.url);
      }
    }

    // Extract Google article metadata
    const signature = html.match(/data-n-a-sg=["']([^"']+)["']/)?.[1];

    const timestamp = html.match(/data-n-a-ts=["']([^"']+)["']/)?.[1];

    const idFromPage = html.match(/data-n-a-id=["']([^"']+)["']/)?.[1];

    if (!signature || !timestamp || !idFromPage) {
      return null;
    }

    const innerPayload = JSON.stringify([
      "garturlreq",
      [
        [
          "X",
          "X",
          ["X", "X"],
          null,
          null,
          1,
          1,
          "NG:en",
          null,
          1,
          null,
          null,
          null,
          null,
          null,
          0,
          1,
        ],
        "X",
        "X",
        1,
        [1, 1, 1],
        1,
        1,
        null,
        0,
        0,
        null,
        0,
      ],
      idFromPage,
      Number(timestamp),
      signature,
    ]);

    const outerPayload = [[["Fbv4je", innerPayload, null, "generic"]]];

    const form = new URLSearchParams({
      "f.req": JSON.stringify(outerPayload),
    });

    const rpcUrl =
      "https://news.google.com/_/DotsSplashUi/data/batchexecute?rpcids=Fbv4je";

    const { response: rpcResponse, text: raw } = await fetchWithTimeout(
      rpcUrl,
      {
        method: "POST",
        headers: {
          "User-Agent": "Mozilla/5.0",
          Cookie: "CONSENT=PENDING+987; SOCS=CAI",
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          Origin: "https://news.google.com",
          Referer: "https://news.google.com/",
          "X-Same-Domain": "1",
        },
        body: form.toString(),
      },
      7000,
    );

    if (!rpcResponse.ok) return null;

    const separator = raw.indexOf("\n\n");

    const jsonText =
      separator >= 0
        ? raw.slice(separator + 2)
        : raw.replace(/^\)\]\}'\s*/, "");

    const frames = JSON.parse(jsonText);

    const frame = frames.find(
      (row) => row?.[0] === "wrb.fr" && row?.[1] === "Fbv4je",
    );

    if (!frame?.[2]) return null;

    const result = JSON.parse(frame[2]);

    const publisherUrl = validUrl(result?.[1]);

    if (publisherUrl && new URL(publisherUrl).hostname !== "news.google.com") {
      return publisherUrl;
    }

    return null;
  } catch (error) {
    console.error("Google News resolution error:", error.message);

    return null;
  }
}

// ==================================================
// 5. EXTRACT IMAGE FROM RSS DATA
// ==================================================

function findImageValue(value, baseUrl) {
  if (!value) return null;

  if (typeof value === "string") {
    return validUrl(value, baseUrl);
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const result = findImageValue(item, baseUrl);

      if (result) return result;
    }

    return null;
  }

  if (typeof value === "object") {
    const candidates = [
      value.url,
      value.href,
      value.contentUrl,
      value.src,
      value.$?.url,
      value.$?.href,
      value["@_url"],
    ];

    for (const candidate of candidates) {
      const result = findImageValue(candidate, baseUrl);

      if (result) return result;
    }
  }

  return null;
}

function getRssImage(item) {
  const baseUrl = item.link;

  const image =
    findImageValue(item.enclosure, baseUrl) ||
    findImageValue(item["media:content"], baseUrl) ||
    findImageValue(item["media:thumbnail"], baseUrl);

  if (image && isUsableImage(image)) {
    return image;
  }

  return null;
}

// ==================================================
// 6. IMAGE VALIDATION
// ==================================================

function isUsableImage(imageUrl) {
  if (!imageUrl) return false;

  try {
    const url = new URL(imageUrl);
    const host = url.hostname.toLowerCase();

    const blockedDomains = [
      "news.google.com",
      "gstatic.com",
      "googleusercontent.com",
    ];

    if (
      blockedDomains.some(
        (domain) => host === domain || host.endsWith("." + domain),
      )
    ) {
      return false;
    }

    if (/placeholder|no[-_]?image|dummy|favicon|sprite/i.test(url.pathname)) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

// ==================================================
// 7. EXTRACT FEATURED IMAGE FROM PUBLISHER WEBSITE
// ==================================================

function extractPublisherImage(html, baseUrl) {
  if (!html || typeof html !== "string") {
    return null;
  }

  // A. Open Graph and Twitter metadata
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];

  const preferred = [
    "og:image",
    "og:image:secure_url",
    "twitter:image",
    "twitter:image:src",
  ];

  for (const tag of metaTags) {
    const property = (
      getAttribute(tag, "property") || getAttribute(tag, "name")
    ).toLowerCase();

    if (!preferred.includes(property)) continue;

    const image = validUrl(getAttribute(tag, "content"), baseUrl);

    if (isUsableImage(image)) return image;
  }

  // B. JSON-LD structured data
  const scripts = html.matchAll(
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  );

  function inspectStructuredData(data) {
    if (!data) return null;

    if (Array.isArray(data)) {
      for (const item of data) {
        const result = inspectStructuredData(item);

        if (result) return result;
      }

      return null;
    }

    if (typeof data !== "object") return null;

    const imageKeys = [
      "image",
      "thumbnailUrl",
      "thumbnail",
      "primaryImageOfPage",
    ];

    for (const key of imageKeys) {
      if (data[key]) {
        const image = findImageValue(data[key], baseUrl);

        if (isUsableImage(image)) return image;
      }
    }

    if (data["@graph"]) {
      return inspectStructuredData(data["@graph"]);
    }

    return null;
  }

  for (const script of scripts) {
    try {
      const data = JSON.parse(script[1]);
      const image = inspectStructuredData(data);

      if (image) return image;
    } catch {
      // Continue searching
    }
  }

  // C. Image source link
  const links = html.match(/<link\b[^>]*>/gi) || [];

  for (const tag of links) {
    if (getAttribute(tag, "rel").toLowerCase() === "image_src") {
      const image = validUrl(getAttribute(tag, "href"), baseUrl);

      if (isUsableImage(image)) return image;
    }
  }

  return null;
}

async function getPublisherImage(articleUrl) {
  try {
    if (!articleUrl) return null;

    const parsed = new URL(articleUrl);

    if (parsed.hostname === "news.google.com") {
      return null;
    }

    const { response, text } = await fetchWithTimeout(
      articleUrl,
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "text/html,application/xhtml+xml",
        },
      },
      5000,
    );

    if (!response.ok) return null;

    const contentType = response.headers.get("content-type") || "";

    if (!contentType.includes("text/html")) {
      return null;
    }

    return extractPublisherImage(
      text.slice(0, 1000000),
      response.url || articleUrl,
    );
  } catch (error) {
    return null;
  }
}

// ==================================================
// 8. IDENTIFY CONSTRUCTION NEWS CATEGORY
// ==================================================

function getImageTopic(article) {
  const text = (
    (article.title || "") +
    " " +
    (article.content || "")
  ).toLowerCase();

  if (/refinery|oil and gas|pipeline|industrial plant/.test(text)) {
    return "industrial";
  }

  if (/bridge|flyover|viaduct/.test(text)) {
    return "bridge";
  }

  if (/drain|culvert|sewer|stormwater|channel/.test(text)) {
    return "drainage";
  }

  if (/road|highway|asphalt|pavement|expressway/.test(text)) {
    return "road";
  }

  if (/building|housing|cement|concrete|structure|estate/.test(text)) {
    return "building";
  }

  return "construction";
}

// ==================================================
// 9. SEARCH OPENVERSE FOR COMMERCIAL-USE IMAGES
// ==================================================

async function searchOpenverse(topic) {
  try {
    const config = IMAGE_QUERIES[topic];

    if (!config) return [];

    const url = new URL("https://api.openverse.org/v1/images/");

    url.searchParams.set("q", config.query);
    url.searchParams.set("license_type", "commercial");
    url.searchParams.set("category", "photograph");
    url.searchParams.set("aspect_ratio", "wide");
    url.searchParams.set("size", "medium");
    url.searchParams.set("filter_dead", "true");
    url.searchParams.set("mature", "false");
    url.searchParams.set("page_size", "20");

    const { response, text } = await fetchWithTimeout(
      url.toString(),
      {
        headers: {
          Accept: "application/json",
        },
      },
      8000,
    );

    if (!response.ok) {
      throw new Error(`Openverse HTTP error: ${response.status}`);
    }

    const data = JSON.parse(text);

    return (data.results || [])
      .map((photo) => {
        const tags = (photo.tags || []).map((tag) =>
          typeof tag === "string" ? tag : tag.name,
        );

        const searchableText = [photo.title || "", ...tags]
          .join(" ")
          .toLowerCase();

        // Measure relevance against the article category
        const matches = config.keywords.filter((keyword) =>
          searchableText.includes(keyword.toLowerCase()),
        );

        return {
          image: validUrl(photo.thumbnail || photo.url),

          title: photo.title || "Construction photograph",
          tags,

          creator: photo.creator || "Openverse contributor",

          creatorUrl: photo.creator_url || "",
          sourceUrl: photo.foreign_landing_url || "",

          license: photo.license || "",
          licenseVersion: photo.license_version || "",
          licenseUrl: photo.license_url || "",

          provider: photo.provider || "Openverse",
          attribution: photo.attribution || "",

          relevance: matches.length,
        };
      })
      .filter((photo) => {
        const text = [photo.title, ...(photo.tags || [])]
          .join(" ")
          .toLowerCase();

        const hasStrongConstructionEvidence =
          /\b(construction|civil engineering|roadworks|paving|concrete|building site|excavator|crane|bridge construction|culvert|drainage|refinery|industrial plant|pipeline)\b/i.test(
            text,
          );

        return (
          photo.image &&
          photo.sourceUrl &&
          photo.license &&
          photo.licenseUrl &&
          photo.relevance >= 2 &&
          hasStrongConstructionEvidence
        );
      })
      .sort((a, b) => b.relevance - a.relevance);
  } catch (error) {
    console.error("Openverse image search failed:", error.message);

    return [];
  }
}

// ==================================================
// 10. CONTROL CONCURRENT REQUESTS
// ==================================================

async function mapWithLimit(items, limit, callback) {
  const results = new Array(items.length);

  let nextIndex = 0;

  async function worker() {
    while (true) {
      const index = nextIndex++;

      if (index >= items.length) return;

      try {
        results[index] = await callback(items[index], index);
      } catch (error) {
        console.error("Processing error:", error.message);

        results[index] = items[index];
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => worker()),
  );

  return results;
}

// ==================================================
// 11. ADD PUBLISHER AND STOCK IMAGES TO ARTICLES
// ==================================================

async function processImages(articles) {
  // Process the eight newest articles for publisher images
  const publisherBatch = articles.slice(0, 8);

  const remainingArticles = articles.slice(8);

  // Resolve links and attempt publisher image extraction
  const processedPublisherArticles = await mapWithLimit(
    publisherBatch,
    2,
    async (article) => {
      let publisherUrl = article.link;

      // Resolve Google News redirect
      if (article.link && article.link.includes("news.google.com")) {
        const resolved = await resolveGoogleNewsUrl(article.link);

        if (resolved) {
          publisherUrl = resolved;
        }
      }

      // First try RSS image
      let publisherImage = isUsableImage(article.image) ? article.image : null;

      // Then inspect original publisher webpage
      if (!publisherImage) {
        publisherImage = await getPublisherImage(publisherUrl);
      }

      return {
        ...article,

        link: publisherUrl,

        image: publisherImage,
        imageKind: publisherImage ? "publisher" : null,
      };
    },
  );

  // Preserve valid RSS images for remaining articles
  const otherArticles = remainingArticles.map((article) => {
    const image = isUsableImage(article.image) ? article.image : null;

    return {
      ...article,
      image,
      imageKind: image ? "publisher" : null,
    };
  });

  const enrichedArticles = [...processedPublisherArticles, ...otherArticles];

  // Identify distinct image categories
  const topics = [...new Set(enrichedArticles.map(getImageTopic))];

  // Search Openverse once for each category
  // searchOpenverse is called here, not merely defined.
  const imageResults = await Promise.all(
    topics.map(async (topic) => {
      const images = await searchOpenverse(topic);

      return [topic, images];
    }),
  );

  const imagePools = Object.fromEntries(imageResults);

  // Track usage so images are rotated
  const usageCounts = {};

  return enrichedArticles.map((article) => {
    const topic = getImageTopic(article);

    let pool = imagePools[topic] || [];

    // Use general construction images if category search
    // doesn't return suitable photographs.
    // if (!pool.length && topic !== "construction") {
    //   pool = imagePools.construction || [];
    // }

    const usage = usageCounts[topic] || 0;

    const stockImage = pool.length ? pool[usage % pool.length] : null;

    usageCounts[topic] = usage + 1;

    // Publisher image takes priority
    if (article.imageKind === "publisher" && article.image) {
      return {
        ...article,

        imageKind: "publisher",

        fallbackImage: stockImage?.image || null,
        fallbackCredit: stockImage?.creator || "",
        fallbackCreditUrl: stockImage?.creatorUrl || "",
        fallbackSourceUrl: stockImage?.sourceUrl || "",
        fallbackLicense: stockImage?.license || "",
        fallbackLicenseUrl: stockImage?.licenseUrl || "",
        fallbackProvider: stockImage?.provider || "",
      };
    }

    // Use a relevant Openverse image
    if (stockImage) {
      return {
        ...article,

        image: stockImage.image,
        imageKind: "illustrative",

        imageCredit: stockImage.creator,
        imageCreditUrl: stockImage.creatorUrl,
        imageSourceUrl: stockImage.sourceUrl,
        imageLicense: stockImage.license,
        imageLicenseVersion: stockImage.licenseVersion,
        imageLicenseUrl: stockImage.licenseUrl,
        imageProvider: stockImage.provider,
        imageAttribution: stockImage.attribution,
      };
    }

    // No suitable photograph available
    return {
      ...article,

      image: null,
      imageKind: "none",
    };
  });
}

// ==================================================
// 12. MAIN VERCEL SERVERLESS API
// ==================================================

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed",
    });
  }

  try {
    // Fetch all six news RSS feeds
    const feedResults = await Promise.allSettled(
      NEWS_QUERIES.map(async (query) => {
        const url = new URL("https://news.google.com/rss/search");

        url.searchParams.set("q", query);
        url.searchParams.set("hl", "en-NG");
        url.searchParams.set("gl", "NG");
        url.searchParams.set("ceid", "NG:en");

        const feed = await parser.parseURL(url.toString());

        return feed.items.map((item) => {
          const source =
            typeof item.source === "string" ? item.source : item.source?.title;

          return {
            title: item.title || "",
            link: item.link || "",
            pubDate: item.pubDate || "",

            content: item.contentSnippet || item.description || "",

            source: source || item.title?.split(" - ").pop() || "Google News",

            guid: item.guid || item.link,

            image: getRssImage(item),
          };
        });
      }),
    );

    // Count successful and unsuccessful feeds
    const successfulFeeds = feedResults.filter(
      (result) => result.status === "fulfilled",
    );

    const failedFeeds = feedResults.filter(
      (result) => result.status === "rejected",
    );

    // Combine articles
    const articles = successfulFeeds.flatMap((result) => result.value);

    // Remove duplicates
    const uniqueArticles = [
      ...new Map(
        articles
          .filter((article) => article.link)
          .map((article) => [article.link, article]),
      ).values(),
    ];

    // Sort newest first
    uniqueArticles.sort((a, b) => {
      const dateA = new Date(a.pubDate).getTime() || 0;
      const dateB = new Date(b.pubDate).getTime() || 0;

      return dateB - dateA;
    });

    // Select the latest 20 articles
    const latestArticles = uniqueArticles.slice(0, 20);

    // Process publisher and Openverse images
    const finalArticles = await processImages(latestArticles);

    // Cache in production; disable cache during local development
    if (process.env.NODE_ENV === "production") {
      res.setHeader(
        "Cache-Control",
        "s-maxage=1800, stale-while-revalidate=3600",
      );
    } else {
      res.setHeader("Cache-Control", "no-store");
    }

    return res.status(200).json({
      success: true,

      total: finalArticles.length,

      feedsAttempted: NEWS_QUERIES.length,
      feedsSuccessful: successfulFeeds.length,
      feedsFailed: failedFeeds.length,

      publisherImages: finalArticles.filter(
        (article) => article.imageKind === "publisher",
      ).length,

      illustrativeImages: finalArticles.filter(
        (article) => article.imageKind === "illustrative",
      ).length,

      articles: finalArticles,
    });
  } catch (error) {
    console.error("UltraAdvance News API error:", error);

    return res.status(500).json({
      success: false,
      error: error.message || "Unable to retrieve news at this time.",
    });
  }
};
