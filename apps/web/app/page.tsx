import CategoryCard from '@/components/CategoryCard';
import DesignCard from '@/components/DesignCard';
import { fetchAPI } from '@/lib/api';
import type { Category, Design, StrapiCollectionResponse } from '@/types/strapi';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const categoriesRes = await fetchAPI<StrapiCollectionResponse<Category>>(
    '/api/categorias?populate=portada&sort=nombre:asc'
  );
  const featuredRes = await fetchAPI<StrapiCollectionResponse<Design>>(
    '/api/disenos?filters[destacado][$eq]=true&populate=galeria,categoria&sort=fecha_publicacion:desc'
  );

  const categories = categoriesRes?.data ?? [];
  const featured = featuredRes?.data ?? [];

  return (
    <main className="container mx-auto px-4 py-8">
      <section className="mb-12">
        <h1 className="mb-4 text-3xl font-bold">Portafolio de Diseño</h1>
        <p className="text-gray-600">Explora nuestras categorías y descubre diseños únicos.</p>
      </section>
      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-semibold">Categorías</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-semibold">Diseños destacados</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((design) => (
            <DesignCard key={design.id} design={design} />
          ))}
        </div>
      </section>
    </main>
  );
}
