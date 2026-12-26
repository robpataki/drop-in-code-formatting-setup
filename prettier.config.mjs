const config = {
  // .editorconfig option map
  endOfLine: 'lf',
  useTabs: false,
  tabWidth: 2,
  printWidth: 80,

  // Sensible Front-end JavaScript defaults
  singleQuote: true,
  trailingComma: 'all',
  proseWrap: 'never',
  embeddedLanguageFormatting: 'auto',

  overrides: [
    {
      files: [
        '**/*.css',
        '**/*.scss',
        '**/*.html',
        '**/*.html',
        '**/*.yml',
        '**/*.yaml',
        '**/*.json',
      ],
      options: {
        singleQuote: false,
      },
    },
  ],
};

export default config;
