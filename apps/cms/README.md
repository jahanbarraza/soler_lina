# CMS – Strapi v5

Este paquete contiene la configuración básica del **CMS** utilizando
Strapi v5. Aquí se definen los tipos de contenido que permiten
organizar tus diseños por categorías, etiquetas y autores.

## Estructura

```
apps/cms/
├── src/api/                ← Definiciones de tipos de contenido
│   ├── categoria/
│   │   └── content-types/
│   │       └── categoria/
│   │           └── schema.json
│   ├── diseno/
│   │   └── content-types/diseno/schema.json
│   ├── tag/
│   │   └── content-types/tag/schema.json
│   ├── autor/
│   │   └── content-types/autor/schema.json
│   ├── home/
│   │   └── content-types/home/schema.json
│   └── ajustes/
│       └── content-types/ajustes/schema.json
├── config/
│   ├── plugins.js          ← Configuración de Cloudinary
│   ├── database.js         ← Configuración de PostgreSQL
│   └── server.js           ← Configuración del servidor
├── package.json            ← Dependencias y scripts
└── .env.example            ← Variables de entorno
```

### Instalación

Este proyecto requiere Node .js 18 o superior.

```bash
cd apps/cms
npm install
```

### Uso

Durante el desarrollo local, ejecuta:

```bash
npm run develop
```

Esto arrancará el servidor de Strapi en `http://localhost:1337`.

### Variables de entorno

Copia el archivo `.env.example` a `.env` y completa los valores de
configuración de la base de datos y Cloudinary. Los valores por
defecto (usuario `strapi`, contraseña `strapi`) son adecuados para
desarrollo local.
