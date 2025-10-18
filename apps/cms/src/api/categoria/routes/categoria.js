module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/categorias',
      handler: 'categoria.find',
      config: { auth: false } // quita 'auth:false' si quieres requerir auth
    },
    {
      method: 'GET',
      path: '/categorias/:id',
      handler: 'categoria.findOne',
      config: { auth: false }
    }
  ],
};
