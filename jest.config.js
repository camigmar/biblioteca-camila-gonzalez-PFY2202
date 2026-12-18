export default {
  // jsdom con fetch, Request y Response de Node (los necesita MSW 2)
  testEnvironment: 'jest-fixed-jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.js'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  // Babel traduce el JSX y los import
  transform: {
    '[.]m?jsx?$': [
      'babel-jest',
      {
        presets: [
          ['@babel/preset-env', { targets: { node: 'current' } }],
          ['@babel/preset-react', { runtime: 'automatic' }],
        ],
        plugins: ['./src/test/importMetaEnv.cjs'],
      },
    ],
  },
  // Estos paquetes de MSW vienen solo en ESM, así que Babel también los traduce
  transformIgnorePatterns: ['/node_modules/(?!(rettime|until-async|@open-draft)/)'],
  // Cobertura de todo src, menos el inicio de la app, los mocks y las pruebas
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/mocks/**',
    '!src/test/**',
    '!src/**/*.test.{js,jsx}',
  ],
  // Cobertura mínima: si baja de 90% las pruebas fallan
  coverageThreshold: {
    global: {
      statements: 90,
      branches: 90,
      functions: 90,
      lines: 90,
    },
  },
}
