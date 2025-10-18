import { notFound } from 'next/navigation';

import DesignCard from '@/components/DesignCard';
import { fetchAPI } from '@/lib/api';
import type { Category, Design, StrapiCollectionResponse } from '@/types/strapi';

interface Params {
  slug: string;
}

export const dynamic = 'force-dynamic';

export default async function CategoriaDetalle({ params }: { params: Params }) {
  const { slug } = params;

  const categoryRes = await fetchAPI<StrapiCollectionResponse<Category>>(
    `/api/categorias?filters[slug][$eq]=${slug}&populate=portada`
  );
  const category = categoryRes?.data?.[0];

  if (!category) {
    return notFound();
  }

  const designsRes = await fetchAPI<StrapiCollectionResponse<Design>>(
    `/api/disenos?filters[categoria][slug][$eq]=${slug}&populate=galeria,categoria&sort=fecha_publicacion:desc`
  );
  const designs = designsRes?.data ?? [];

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">{category.attributes.nombre}</h1>
      {designs.length === 0 && <p>No hay diseños en esta categoría.</p>}
      <div className="grid gap-6 md:grid-cols-3">
        {designs.map((design) => (
          <DesignCard key={design.id} design={design} />
        ))}
      </div>
    </main>
  );
}
