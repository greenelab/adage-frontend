module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  transform: {
    '^.+\\.js$': ['@swc/jest', {
      jsc: { parser: { syntax: 'ecmascript', jsx: true }, transform: { react: { runtime: 'automatic' } } },
    }],
  },
  moduleNameMapper: {
    '^d3$': '<rootDir>/node_modules/d3/dist/d3.min.js',
    '\\.css$': '<rootDir>/scripts/styleMock.cjs',
    '\\.svg$': '<rootDir>/scripts/svgMock.cjs',
  },
};
