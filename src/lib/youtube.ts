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

/**
 * Latest videos from the channel's public RSS feed (no API key needed).
 * Returns [] on failure so the build still succeeds.
 */
export async function fetchVideos(channelId: string, limit = 6): Promise<Video[]> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
    if (!res.ok) throw new Error(`YouTube RSS ${res.status}`);
    const xml = await res.text();
    const entries = xml.split('<entry>').slice(1);
    return entries.slice(0, limit).map((e) => {
      const id = e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] ?? '';
      return {
        id,
        title: decode(e.match(/<title>([^<]+)<\/title>/)?.[1] ?? ''),
        published: e.match(/<published>([^<]+)<\/published>/)?.[1] ?? '',
        url: `https://www.youtube.com/watch?v=${id}`,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      };
    });
  } catch (err) {
    console.warn(`[youtube] could not fetch feed: ${err}`);
    return [];
  }
}
