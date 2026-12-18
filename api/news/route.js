// import Parser from "rss-parser";
// import { NextResponse } from "next/server";

// const parser = new Parser({
//   timeout: 15000,
// });

// const queries = [
//   "Nigeria civil engineering",
//   "Nigeria road construction",
//   "Nigeria infrastructure projects",
//   "Nigeria building construction",
//   "World Bank Nigeria infrastructure projects",
//   "civil engineering construction technology",
// ];

// export async function GET() {
//   const results = await Promise.allSettled(
//     queries.map(async (query) => {
//       const url = new URL("https://news.google.com/rss/search");

//       url.searchParams.set("q", query);
//       url.searchParams.set("hl", "en-NG");
//       url.searchParams.set("gl", "NG");
//       url.searchParams.set("ceid", "NG:en");

//       const feed = await parser.parseURL(url.toString());

//       return feed.items.map((item) => ({
//         title: item.title,
//         link: item.link,
//         pubDate: item.pubDate,
//         content: item.contentSnippet || item.content || "",
//         source: item.creator || feed.title,
//         guid: item.guid || item.link,
//       }));
//     }),
//   );

//   const articles = results
//     .filter((r) => r.status === "fulfilled")
//     .flatMap((r) => r.value);

//   const unique = [
//     ...new Map(articles.map((article) => [article.link, article])).values(),
//   ];

//   unique.sort((a, b) => new Date(b.pubDate || 0) - new Date(a.pubDate || 0));

//   return NextResponse.json({
//     success: true,
//     total: unique.length,
//     articles: unique,
//   });
// }

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "UltraAdvance News API is working!",
  });
}