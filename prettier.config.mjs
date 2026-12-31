const config = {
  // Map .editorconfig options to Prettier properties
  endOfLine: 'lf',
  useTabs: false,
  tabWidth: 2,
  printWidth: 80,

  // Set sensible defaults
  singleQuote: true,
  trailingComma: 'all',
  proseWrap: 'never',
  embeddedLanguageFormatting: 'auto',

  // Add shell support via plugin
  plugins: ['prettier-plugin-sh'],

  // Override sensible defaults as appropriate
  overrides: [
    {
      files: [
        '*.y(?:a|)ml',
        '*.json',
        '*.html',
        '*.vue',
        '*.astro',
        '*.(?:s|)css',
      ],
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
