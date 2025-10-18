/**
 * Configuración de los plugins de Strapi
 *
 * Este archivo define Cloudinary como proveedor de subida de
 * archivos. Asegúrate de instalar `@strapi/provider-upload-cloudinary` en
 * tu proyecto. Las credenciales se obtienen de variables de entorno.
 */


module.exports = ({ env }) => ({
  upload: {
    config: {
      provider: '@strapi/provider-upload-cloudinary',
      providerOptions: {
        cloud_name: env('CLOUDINARY_NAME'),
        api_key: env('CLOUDINARY_KEY'),
        api_secret: env('CLOUDINARY_SECRET'),
      },
      actionOptions: {
        upload: {},
        delete: {},
      },
    },
  },
});