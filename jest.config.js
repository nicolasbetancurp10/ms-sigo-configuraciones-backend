const { resolve } = require('path');

module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    coverageProvider: 'v8',
    roots: ['<rootDir>/src', '<rootDir>/test'],
    testMatch: ['**/*.steps.ts', '**/*.test.ts'],
    coverageDirectory: './coverage/',
    collectCoverage: true,
    collectCoverageFrom: [
        'src/**/*.ts',
        '!src/**/*.d.ts',
        '!src/application/data/in/**/*.ts',
        '!src/application/data/out/**/*.ts',
        '!src/domain/interfaces/**',
        '!src/domain/repository/**/*.ts',
        '!src/**/index.ts',
        '!src/**/interfaces/**',
    ],
    moduleNameMapper: {
        '^@application/(.*)$': resolve(__dirname, './src/application/$1'),
        '^@domain/(.*)$': resolve(__dirname, './src/domain/$1'),
        '^@infrastructure/(.*)$': resolve(__dirname, './src/infrastructure/$1'),
        '^@configuration/(.*)$': resolve(__dirname, './src/configuration/$1'),
        '^@configuration$': resolve(__dirname, './src/configuration/index'),
        '^@util$': resolve(__dirname, './src/util/index'),
    },
};
