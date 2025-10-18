export interface StrapiItem<T> {
  id: number;
  attributes: T;
}

export interface StrapiCollectionResponse<TItem> {
  data: TItem[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiMediaFormat {
  url: string;
  width?: number | null;
  height?: number | null;
}

export interface StrapiMediaAttributes {
  url: string;
  alternativeText?: string | null;
  caption?: string | null;
  width?: number | null;
  height?: number | null;
  formats?: Record<string, StrapiMediaFormat> | null;
}

export type StrapiMedia = StrapiItem<StrapiMediaAttributes>;

export interface StrapiMediaRelation {
  data: StrapiMedia | null;
}

export interface StrapiMediaCollectionRelation {
  data: StrapiMedia[];
}

export interface CategoryAttributes {
  nombre: string;
  slug: string;
  descripcion?: string | null;
  portada?: StrapiMediaRelation | null;
}

export type Category = StrapiItem<CategoryAttributes>;

export interface CategoryRelation {
  data: Category | null;
}

export interface DesignAttributes {
  titulo: string;
  slug: string;
  descripcion?: string | null;
  categoria?: CategoryRelation | null;
  galeria?: StrapiMediaCollectionRelation | null;
  fecha_publicacion?: string | null;
  destacado?: boolean | null;
}

export type Design = StrapiItem<DesignAttributes>;
