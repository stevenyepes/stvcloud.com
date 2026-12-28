import type { APIRoute } from 'astro';
import { youtubeChannelId } from '../data/projects';
import { fetchVideos } from '../lib/youtube';

/** The videos this build used. The next build falls back to them if YouTube is down. */
export const GET: APIRoute = async ({ site }) => Response.json(await fetchVideos(youtubeChannelId, site));
