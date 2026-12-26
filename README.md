# Drop-in code hygiene setup

Drop-in code hygiene tooling setup for enterprise engineering teams. Works with JavaScript, TypeScript, Markdown, JSON, Yaml files using Node and Git.

## Questions

1. Is version locking tools important? If so, how to lock them?

## Map of formatting options

| Option name | Editor config option | Prettier property | VS Code setting |
| --- | --- | --- | --- |
| Line endings | `end_of_line = lf` | `endOfLine: 'lf'` (default) | `"files.eol": "\n"` |
| Indent style | `indent_style = space` | `useTabs: false` (default) | `"editor.insertSpaces": true` |
| Indent size | `indent_size = 2` | `tabWidth: 2` (default) | `"editor.tabSize": 2` |
| Line length * | `max_line_length = 80` | ~`printWidth: 80` * | ~`"editor.rulers": [80]`, ~`"editor.wordWrapColumn": 80` *, ~`"editor.wordWrap": "bounded"` * |

## Line length is messy

The editor config's `max_line_length` property is a little bit messy – various tools interpret it differently, and for very good reason. Code and content is not the same, and even clever computers cannot decide for humans if forcing text to break at exact character limits makes it more readable, or the result is the exact opposite. The reality of this property is that some tools (VS Code for example) don't use it at all, some others do use it but implement it differently.

To make the rationale behind this setup clear, allow me to share some context from the tools themselves with you, dear reader:

1. Editor config's original intention with the `max_line_length` property seems to have been making sure that the code editor ["forces hard line wrapping after the amount of characters specified"](https://github.com/editorconfig/editorconfig/wiki/editorconfig-properties#max_line_length).
2. Prettier maps its `printWidth` property directly to the value of the editor config's `max_line_length` property and it treats it as "generally preferred length", so certain lines of text will come shorter, while others will be slightly longer depending on their content. Prettier applies soft wraps to the text.
3. VS Code has long lacked support for `max_line_length`, but it provides visual guidance for line length without reformatting the file:

- `"editor.rulers": [80]`: render vertical lines(s) at certain character positions for visual guidance.
- `editor.wordWrapColumn": 80`: soft wrap lines of text if the length of the line exceeds a specific limit.
- `editor.wordWrap": "bounded"`: xxx

<!-- 4. Up until v8.53.0 ESLint used to support `max-len`, which has deprecated the core max-len property, which used to enforce a hard wrap. https://eslint.style/rules/max-len -->
