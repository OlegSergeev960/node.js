import js from '@eslint/js'
import react from 'eslint-plugin-react'
import prettierConfig from 'eslint-config-prettier' // Только отключение конфликтов

export default [
    js.configs.recommended,
    ...react.configs.flat['jsx-runtime'],
    {
        rules: {
            // Ваши кастомные правила
        },
    },
    prettierConfig, // Должен быть последним в массиве
]
