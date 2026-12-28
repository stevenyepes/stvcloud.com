export interface Video {
  id: string;
  title: string;
  published: string;
  url: string;
  thumbnail: string;
}

const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

const RETRY_AFTER = [2_000, 5_000, 10_000];
const TIMEOUT = 10_000;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const toVideo = (id: string, title: string, published: string): Video => ({
  id,
  title,
  published,
  url: `https://www.youtube.com/watch?v=${id}`,
  thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
});
const isUsable = (v: Partial<Video> | null) =>
  /^[\w-]{11}$/.test(v?.id ?? '') && typeof v?.title === 'string' && !Number.isNaN(Date.parse(v?.published ?? ''));

async function get(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
  if (!res.ok) throw new Error(`${new URL(url).host} ${res.status}`);
  return res;
}

async function fromFeed(channelId: string): Promise<Video[]> {
  const xml = await (await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`)).text();
  const videos = xml
    .split('<entry>')
    .slice(1)
    .map((e) =>
      toVideo(
        e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] ?? '',
        decode(e.match(/<title>([^<]+)<\/title>/)?.[1] ?? ''),
        e.match(/<published>([^<]+)<\/published>/)?.[1] ?? '',
      ),
    )
    .filter(isUsable);
  if (videos.length === 0) throw new Error('the feed has no videos');
  return videos;
}

/** The list the live site was last built with, published by src/pages/videos.json.ts. */
async function fromLiveSite(site: URL): Promise<Video[]> {
  const list: unknown = await (await get(new URL(`/videos.json?t=${Date.now()}`, site).href)).json();
  if (!Array.isArray(list)) throw new Error('/videos.json is not a list');
  return list.filter(isUsable).map((v: Video) => toVideo(v.id, v.title, v.published));
}

async function load(channelId: string, site?: URL): Promise<Video[]> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fromFeed(channelId);
    } catch (err) {
      console.warn(`[youtube] attempt ${attempt + 1} failed: ${err}`);
      if (attempt === RETRY_AFTER.length) break;
      await wait(RETRY_AFTER[attempt]);
    }
  }
  if (!site) return [];
  try {
    const videos = await fromLiveSite(site);
    console.warn(`[youtube] using the ${videos.length} videos of the live site`);
    return videos;
  } catch (err) {
    console.warn(`[youtube] no copy on the live site either: ${err}`);
    return [];
  }
}

const loads = new Map<string, Promise<Video[]>>();

/**
 * Latest videos from the channel's public RSS feed (no API key needed), newest first.
 * YouTube sometimes answers 5xx for a while, so it retries and then falls back to the
 * live site's own copy. Returns [] if both fail, so the build still succeeds.
 * Loaded once per build: every page shows the same list.
 */
export function fetchVideos(channelId: string, site?: URL): Promise<Video[]> {
  let videos = loads.get(channelId);
  if (!videos) loads.set(channelId, (videos = load(channelId, site)));
  return videos;
}
