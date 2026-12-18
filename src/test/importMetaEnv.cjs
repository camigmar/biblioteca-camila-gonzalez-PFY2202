// Plugin de Babel solo para las pruebas (Vite no lo usa)
// Jest no conoce import.meta.env, así que se cambia por este objeto
// La ruta base es la misma de vite.config.js
const env = { BASE_URL: '/biblioteca-camila-gonzalez-PFY2202/' }

module.exports = function importMetaEnv({ types }) {
  return {
    visitor: {
      MemberExpression(path) {
        const { object, property } = path.node
        if (object.type === 'MetaProperty' && property.name === 'env') {
          path.replaceWith(types.valueToNode(env))
        }
      },
    },
  }
}
