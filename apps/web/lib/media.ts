const CMS_URL = process.env.NEXT_PUBLIC_CMS_URL || 'http://localhost:1337';

/**
 * Normaliza una URL proveniente de Strapi para que siempre sea absoluta.
 */
export function getStrapiMedia(url?: string | null) {
  if (!url) {
    return null;
  }
  if (url.startsWith('http')) {
    return url;
  }
  return `${CMS_URL}${url}`;
}
