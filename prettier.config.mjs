const config = {
  // .editorconfig options mapped
  endOfLine: 'lf',
  useTabs: false,
  tabWidth: 2,
  printWidth: 80,

  // Sensible defaults
  singleQuote: true,
  trailingComma: 'all',
  proseWrap: 'never',
  embeddedLanguageFormatting: 'auto',

  // Plugins
  plugins: ['prettier-plugin-sh'],

  // Overrides
  overrides: [
    {
      files: ['*.(?:s|)css', '*.y(?:a|)ml', '*.html', '*.astro', '*.json'],
      options: {
        singleQuote: false,
      },
    },
    {
      files: '*.bats',
      options: {
        parser: 'sh',
        variant: 8,
      },
    },
  ],
};

export default config;
