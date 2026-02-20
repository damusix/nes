import HapiPlugin from '@hapi/eslint-plugin';


export default [
    ...HapiPlugin.configs.module,
    {
        languageOptions: {
            sourceType: 'module',
            ecmaVersion: 2022
        }
    }
];
