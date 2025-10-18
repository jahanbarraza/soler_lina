import Image from 'next/image';
import Link from 'next/link';

import { getStrapiMedia } from '@/lib/media';
import type { Design } from '@/types/strapi';

interface DesignCardProps {
  design: Design;
}

export default function DesignCard({ design }: DesignCardProps) {
  const { attributes } = design;
  const galleryItem = attributes.galeria?.data?.[0]?.attributes;
  const thumbUrl = getStrapiMedia(galleryItem?.url);
  const alt = galleryItem?.alternativeText ?? attributes.titulo;
  const categoryName = attributes.categoria?.data?.attributes.nombre;

  return (
    <Link
      href={`/disenos/${attributes.slug}`}
      className="block overflow-hidden rounded-xl shadow transition hover:shadow-lg"
    >
      {thumbUrl && (
        <div className="relative aspect-[4/5]">
          <Image
            src={thumbUrl}
            alt={alt}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 33vw, 100vw"
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="font-semibold">{attributes.titulo}</h3>
        {categoryName && <p className="text-sm text-gray-500">{categoryName}</p>}
      </div>
    </Link>
  );
}
