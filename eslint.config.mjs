import { defineConfig } from 'eslint/config'
import typescriptEslint from 'typescript-eslint'

/** @type {import('eslint').Linter.Config[]} */
export default defineConfig([
  {
    files: ['**/*.ts'],
  },
  {
    plugins: {
      '@typescript-eslint': typescriptEslint.plugin,
    },

    languageOptions: {
      parser: typescriptEslint.parser,
      ecmaVersion: 2022,
      sourceType: 'module',
    },

    rules: {
      '@typescript-eslint/naming-convention': [
        'warn', {
          selector: 'import',
          format: ['camelCase', 'PascalCase'],
        }
      ],
      '@typescript-eslint/array-type': [
        'warn',
        {
          default: 'generic'
        }
      ],

      curly: 'off',
      eqeqeq: 'warn',
      'no-throw-literal': 'warn',
      semi: [
        'error',
        'never',
        {
          beforeStatementContinuationChars: 'always'
        }
      ],
      quotes: [
        'warn',
        'single',
        {
          avoidEscape: true
        }
      ]
    },
  }
])
