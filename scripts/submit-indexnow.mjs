/**
 * Submits every URL in the live sitemap.xml to IndexNow (Bing, Yandex, DuckDuckGo, Naver, Seznam).
 * Run after deploying changes: `npm run indexnow`
 */

const HOST = "www.matryxtechnology.com";
const KEY = "a08a6d4bc890b20601d9567506b41c21";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

async function main() {
    // 1. Confirm the live key verification file is deployed and matches
    const keyRes = await fetch(KEY_LOCATION, { cache: "no-store" });
    const keyBody = (await keyRes.text()).trim();
    if (!keyRes.ok || keyBody !== KEY) {
        console.error(
            `Key verification file not live yet at ${KEY_LOCATION} (HTTP ${keyRes.status}). Deploy to Vercel first, then re-run \`npm run indexnow\`.`
        );
        process.exit(1);
    }

    // 2. Fetch live sitemap URLs
    const sitemapRes = await fetch(SITEMAP_URL, { cache: "no-store" });
    if (!sitemapRes.ok) {
        throw new Error(`Failed to fetch sitemap at ${SITEMAP_URL} (HTTP ${sitemapRes.status})`);
    }
    const xml = await sitemapRes.text();
    const urlList = Array.from(
        new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim()).filter(Boolean))
    );

    if (urlList.length === 0) {
        throw new Error("No <loc> URLs found in sitemap.xml");
    }

    // 3. Submit batch to IndexNow
    const payload = {
        host: HOST,
        key: KEY,
        keyLocation: KEY_LOCATION,
        urlList,
    };

    const submitRes = await fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload),
    });

    const responseText = await submitRes.text();
    console.log(`Submitted ${urlList.length} URLs to IndexNow -> HTTP ${submitRes.status}`);
    if (responseText) {
        console.log(`Response: ${responseText}`);
    }

    if (submitRes.status !== 200 && submitRes.status !== 202) {
        process.exit(1);
    }
}

main().catch((err) => {
    console.error("IndexNow submission failed:", err.message);
    process.exit(1);
});
