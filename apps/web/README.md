# Frontend – Next.js 14

Este paquete contiene el **frontend** de la aplicación del portafolio.
Utiliza **Next.js 14** con el nuevo App Router, **Tailwind CSS** para
estilado y los componentes de **shadcn/ui** para la interfaz. El
frontend consume la API del CMS de Strapi mediante peticiones
HTTP.

## Instalación

```bash
cd apps/web
npm install
```

## Uso en desarrollo

```bash
npm run dev
```

La aplicación se ejecutará en `http://localhost:3000` y consumirá el
CMS en `process.env.NEXT_PUBLIC_CMS_URL` (por defecto
`http://localhost:1337`).

## Páginas incluidas

* **Home (`/`)** – muestra un héroe, categorías y diseños destacados.
* **Categorias (`/categorias`)** – listado de todas las categorías.
* **Detalle de categoría (`/categorias/[slug]`)** – muestra los diseños
  asociados a una categoría.
* **Detalle de diseño (`/disenos/[slug]`)** – galería y detalles de un
  diseño individual.

### Variables de entorno

Copia `.env.example` a `.env` y define la variable `NEXT_PUBLIC_CMS_URL`
con la URL pública de tu instancia de Strapi.
