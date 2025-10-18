import Image from 'next/image';
import Link from 'next/link';

import { getStrapiMedia } from '@/lib/media';
import type { Category } from '@/types/strapi';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const { attributes } = category;
  const cover = attributes.portada?.data?.attributes;
  const imageUrl = getStrapiMedia(cover?.url);
  const alt = cover?.alternativeText ?? attributes.nombre;

  return (
    <Link
      href={`/categorias/${attributes.slug}`}
      className="block overflow-hidden rounded-xl shadow transition hover:shadow-lg"
    >
      {imageUrl && (
        <div className="relative aspect-[4/3]">
          <Image
            src={imageUrl}
            alt={alt}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 33vw, 100vw"
            priority={false}
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{attributes.nombre}</h3>
        {attributes.descripcion && (
          <p className="text-sm text-gray-600">{attributes.descripcion}</p>
        )}
      </div>
    </Link>
  );
}
