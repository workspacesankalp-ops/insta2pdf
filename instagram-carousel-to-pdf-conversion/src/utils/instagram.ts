import { CarouselImage, FetchResult } from '../types';

/**
 * Extract shortcode from an Instagram URL
 */
export function extractShortcode(url: string): string | null {
  const patterns = [
    /instagram\.com\/p\/([A-Za-z0-9_-]+)/,
    /instagram\.com\/reel\/([A-Za-z0-9_-]+)/,
    /instagram\.com\/tv\/([A-Za-z0-9_-]+)/,
    /instagr\.am\/p\/([A-Za-z0-9_-]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) return match[1];
  }

  return null;
}

/**
 * Validate an Instagram URL
 */
export function isValidInstagramUrl(url: string): boolean {
  return extractShortcode(url) !== null;
}

/**
 * Try to fetch carousel images using multiple strategies
 */
export async function fetchCarouselImages(url: string): Promise<FetchResult> {
  const shortcode = extractShortcode(url);
  if (!shortcode) {
    return { success: false, images: [], error: 'Invalid Instagram URL' };
  }

  // Strategy 1: Try the Instagram GraphQL endpoint via a CORS proxy
  try {
    const result = await fetchViaGraphQL(shortcode);
    if (result.success && result.images.length > 0) return result;
  } catch (e) {
    console.log('GraphQL strategy failed:', e);
  }

  // Strategy 2: Try the ?__a=1&__d=dis endpoint via a CORS proxy
  try {
    const result = await fetchViaJsonEndpoint(shortcode);
    if (result.success && result.images.length > 0) return result;
  } catch (e) {
    console.log('JSON endpoint strategy failed:', e);
  }

  // Strategy 3: Try scraping the page HTML for og:image
  try {
    const result = await fetchViaOgTags(shortcode);
    if (result.success && result.images.length > 0) return result;
  } catch (e) {
    console.log('OG tags strategy failed:', e);
  }

  return {
    success: false,
    images: [],
    error:
      'Unable to automatically fetch images from this Instagram post. Instagram restricts direct access to media. Please use the manual upload option below.',
  };
}

const CORS_PROXIES = [
  'https://api.allorigins.win/raw?url=',
  'https://corsproxy.io/?',
];

async function tryFetchWithProxy(url: string): Promise<Response | null> {
  // Try direct first
  try {
    const resp = await fetch(url, { mode: 'cors' });
    if (resp.ok) return resp;
  } catch {
    // Direct fetch failed, try proxies
  }

  for (const proxy of CORS_PROXIES) {
    try {
      const resp = await fetch(proxy + encodeURIComponent(url));
      if (resp.ok) return resp;
    } catch {
      continue;
    }
  }

  return null;
}

async function fetchViaGraphQL(shortcode: string): Promise<FetchResult> {
  const url = `https://www.instagram.com/graphql/query/?query_hash=b3055c01b4b222b8a47dc12b090e4e64&variables=${encodeURIComponent(JSON.stringify({ shortcode, child_comment_count: 0, fetch_comment_count: 0, parent_comment_count: 0, has_threaded_comments: false }))}`;

  const resp = await tryFetchWithProxy(url);
  if (!resp) throw new Error('All proxies failed');

  const data = await resp.json();
  const media = data?.data?.shortcode_media;
  if (!media) throw new Error('No media found');

  const images: CarouselImage[] = [];

  if (media.edge_sidecar_to_children?.edges) {
    // Carousel post
    for (const edge of media.edge_sidecar_to_children.edges) {
      const node = edge.node;
      if (node.display_url) {
        images.push({
          id: node.id || Math.random().toString(36).substr(2, 9),
          url: node.display_url,
          name: `slide-${images.length + 1}.jpg`,
        });
      }
    }
  } else if (media.display_url) {
    // Single post
    images.push({
      id: media.id || Math.random().toString(36).substr(2, 9),
      url: media.display_url,
      name: 'slide-1.jpg',
    });
  }

  return {
    success: images.length > 0,
    images,
    postInfo: {
      username: media.owner?.username,
      caption: media.edge_media_to_caption?.edges?.[0]?.node?.text,
    },
  };
}

async function fetchViaJsonEndpoint(shortcode: string): Promise<FetchResult> {
  const url = `https://www.instagram.com/p/${shortcode}/?__a=1&__d=dis`;

  const resp = await tryFetchWithProxy(url);
  if (!resp) throw new Error('All proxies failed');

  const data = await resp.json();
  const items = data?.items?.[0] || data?.graphql?.shortcode_media;
  if (!items) throw new Error('No items found');

  const images: CarouselImage[] = [];

  // Check for carousel
  const carouselMedia = items.carousel_media || items.edge_sidecar_to_children?.edges;

  if (carouselMedia) {
    for (const item of carouselMedia) {
      const node = item.node || item;
      const imgUrl =
        node.image_versions2?.candidates?.[0]?.url ||
        node.display_url ||
        node.image_versions?.items?.[0]?.url;

      if (imgUrl) {
        images.push({
          id: node.id || Math.random().toString(36).substr(2, 9),
          url: imgUrl,
          name: `slide-${images.length + 1}.jpg`,
        });
      }
    }
  } else {
    const imgUrl =
      items.image_versions2?.candidates?.[0]?.url ||
      items.display_url;

    if (imgUrl) {
      images.push({
        id: items.id || Math.random().toString(36).substr(2, 9),
        url: imgUrl,
        name: 'slide-1.jpg',
      });
    }
  }

  return {
    success: images.length > 0,
    images,
    postInfo: {
      username: items.user?.username || items.owner?.username,
      caption: items.caption?.text || items.edge_media_to_caption?.edges?.[0]?.node?.text,
    },
  };
}

async function fetchViaOgTags(shortcode: string): Promise<FetchResult> {
  const url = `https://www.instagram.com/p/${shortcode}/`;

  const resp = await tryFetchWithProxy(url);
  if (!resp) throw new Error('All proxies failed');

  const html = await resp.text();

  const images: CarouselImage[] = [];

  // Extract og:image tags
  const ogImageRegex = /property="og:image"\s+content="([^"]+)"/g;
  let match;
  while ((match = ogImageRegex.exec(html)) !== null) {
    images.push({
      id: Math.random().toString(36).substr(2, 9),
      url: match[1],
      name: `slide-${images.length + 1}.jpg`,
    });
  }

  // Also try meta content with reversed attribute order
  const altRegex = /content="([^"]+)"\s+property="og:image"/g;
  while ((match = altRegex.exec(html)) !== null) {
    const exists = images.some((img) => img.url === match![1]);
    if (!exists) {
      images.push({
        id: Math.random().toString(36).substr(2, 9),
        url: match[1],
        name: `slide-${images.length + 1}.jpg`,
      });
    }
  }

  // Extract username from page
  let username: string | undefined;
  const usernameMatch = html.match(/"username":"([^"]+)"/);
  if (usernameMatch) username = usernameMatch[1];

  return {
    success: images.length > 0,
    images,
    postInfo: { username },
  };
}
