import Image from 'next/image';
import { notFound } from 'next/navigation';

import { fetchAPI } from '@/lib/api';
import { getStrapiMedia } from '@/lib/media';
import type { Design, StrapiCollectionResponse } from '@/types/strapi';

interface Params {
  slug: string;
}

export const dynamic = 'force-dynamic';

export default async function DisenoDetalle({ params }: { params: Params }) {
  const { slug } = params;
  const res = await fetchAPI<StrapiCollectionResponse<Design>>(
    `/api/disenos?filters[slug][$eq]=${slug}&populate=galeria,categoria,tags,autor`
  );
  const design = res?.data?.[0];

  if (!design) {
    return notFound();
  }

  const attrs = design.attributes;
  const gallery = attrs.galeria?.data ?? [];
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '';
  const whatsappMessage = encodeURIComponent(`Estoy interesado en el diseño ${attrs.slug}`);
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="mb-4 text-3xl font-bold">{attrs.titulo}</h1>
      {gallery.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {gallery.map((image) => {
            const media = image.attributes;
            const imageUrl = getStrapiMedia(media.url);
            const alt = media.alternativeText ?? attrs.titulo;

            if (!imageUrl) {
              return null;
            }

            return (
              <div key={image.id} className="relative aspect-[4/5] overflow-hidden rounded-lg shadow">
                <Image
                  src={imageUrl}
                  alt={alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>
            );
          })}
        </div>
      )}
      {attrs.descripcion && (
        <div className="mt-6 text-gray-700" dangerouslySetInnerHTML={{ __html: attrs.descripcion }} />
      )}
      {attrs.fecha_publicacion && (
        <p className="mt-4 text-sm text-gray-500">
          Publicado el{' '}
          {new Date(attrs.fecha_publicacion).toLocaleDateString('es-CO', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      )}
      <div className="mt-6">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-md bg-primary px-4 py-2 text-white transition hover:bg-primary-dark"
        >
          Cotizar vía WhatsApp
        </a>
      </div>
    </main>
  );
}
