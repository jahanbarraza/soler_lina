/**
 * Configuración del servidor Strapi
 *
 * Define la dirección y el puerto donde Strapi escuchará las
 * peticiones, así como las claves de firma de cookies.
 */

module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS'),
  },
});