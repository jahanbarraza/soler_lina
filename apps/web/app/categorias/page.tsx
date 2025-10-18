import CategoryCard from '@/components/CategoryCard';
import { fetchAPI } from '@/lib/api';
import type { Category, StrapiCollectionResponse } from '@/types/strapi';

export const dynamic = 'force-dynamic';

export default async function CategoriasPage() {
  const categoriesRes = await fetchAPI<StrapiCollectionResponse<Category>>(
    '/api/categorias?populate=portada&sort=nombre:asc'
  );
  const categories = categoriesRes?.data ?? [];

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Categorías</h1>
      <div className="grid gap-6 md:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </main>
  );
}
