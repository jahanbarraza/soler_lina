const API_URL = process.env.NEXT_PUBLIC_CMS_URL || 'http://localhost:1337';

/**
 * Realiza una petición al backend de Strapi.
 *
 * @param path Ruta relativa de la API (por ejemplo, `/api/disenos`).
 * @param init Opciones adicionales para `fetch`.
 * @returns Respuesta deserializada (JSON).
 */
export async function fetchAPI<TResponse>(path: string, init: RequestInit = {}) {
  const url = `${API_URL}${path}`;
  const headers = new Headers(init.headers);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(url, {
    cache: 'no-store',
    ...init,
    headers,
  });

  if (!res.ok) {
    console.error('Error al consultar', url, res.statusText);
    throw new Error(`Error al consultar ${url}: ${res.status}`);
  }

  return (await res.json()) as TResponse;
}
