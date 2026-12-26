# Drop-in code hygiene setup

Drop-in code hygiene tooling setup for enterprise engineering teams.

Personal preferences differ (they are personal and they are preferences after all), but having worked on many enterprise projects with both small and large teams I believe consistency and solid foundations are a lot more important than getting every single team member to agree on every single tool configuration rule.

If you like what you see just copy and paste the files and get building cool things. If you don't like what you see, you can still copy and paste the files and tweak the configuration. I made sure this set up is clean and simple, so you know where to change what to tailor it to your and your team's needs.

## Driving principles

**The following principles shape my setup in this repo:**

1. Code and prose hygiene greatly affects our ability to perceive information without unecessary barriers. Even when file formatting in a code base doesn't reflect a persons' own preference for quotes and indent styles, consistent and well documented formatting standards lower barriers in ways that make reading easier: our brain spends less time and energy on looking for structure and patterns to build familiarity and find an entry point in a document or code snippet, before it can start focusing on the fun parts - the intent, the logic and the functionality.
2. Treat documentation and tooling (such as automation scripts) primary citizens of the code base and demand the same high hygiene standards from them as the app's production code. Markdown files are now driving agentic output as well as documenting intent, decisions and standards. Deployment configuration and validation checking scripts all play an important part in the codebase and should be readable and clean.
3. Every file should read, save and execute the exact same way for every team member and coding agent on every major operating system, IDE and environment. A developer working on Windows shouldn't accidentally introduce CRLF line endings to files, and they should be able to run every shell script that works on macOS machines and linux boxes in the pipeline without having to even thing about it.
4. Engineers and coding agents are treated the same way from the onboarding perspective, and they are both held against the same high level of code hygiene scrutiny

## A typical project

**A typical enterprise codebase will contain the following:**

- Markdown documents
- Configuration via JSON and Yaml (local and CI pipeline)
- Client-side JavaScript and TypeScript
- Stylesheets
- Server-side JavaScript and TypeScript
- Tests (unit, component, e2e)
- Custom automation via Node and shell scripts
- Git hooks
- Agent harness

**File formats used in these projects:**

- Markdown (`.md`)
- JSON (`.json`)
- Yaml (`.yaml`, `.yml`)
- JavaScript (`.js`, `.mjs`)
- TypeScript (`.ts`, `.mts`)
- CSS and Sass (`.css`, `.scss`)
- Shell (`.sh`)
- React (`.jsx`, `.tsx`)
- HTML (`.html`)

**Assumed development and deployment tools:**

- **Git:** version control
- **Node:** JavaScript runtime
- **NPM:** Node package manager and script runner
- **GitHub:** CI pipeline
- **VS Code:** Code editor

## Code hygiene tools

- **Prettier:** file formatting
- **ESLint:** catch syntax errors and bugs

## Format settings

My approach to this problem is simple: use a standards-driven, well documented approach that results in a consistent output for everyone in every environment on every operating system - both humans and coding agents.

- **End of line character:** LF (line feed), not CR (carriage return) and definitely not CRLF (carriage return and line feed)
- **Indentation style:** spaces, not tabs
- **Indentation size:** 2, not 4
- **Preferred line length:** 80

These are the 4 major editor config options, which Prettier maps automatically internally (and coincidentally use the default values which my team and I prefer to use on our projects).

**The setup is built from the ground-up:**

1. At the foundation we have a clean `.editorconfig` file sitting the root folder. Despite editor config is somewhat limited, it is supported by most code editors and Prettier automatically loads and uses the core settings from this file.
2. ESLint checks the codebase for bugs and syntax related issues but it is strictly not touching formatting. That's Prettier's job.
3. Prettier is responsible for formatting. ESLint is configured to make sure it doesn't breach its own **syntax and bug** barrier and leaves formatting to Prettier.

---

## File walkthrough

In this section I will walk through each and every file in this repo to provide context on what they do and why they matter.

`.gitattributes`:

Windows can cause a lot of noise when line ending characters are not configured properly in a project. Mitigate any future problems by telling git to enforce the team's choice of line endings consistently to all file types.

```text
# Default: normalize text files to LF in the repo and on checkout
* text=auto eol=lf

# Explicitly enforce LF for shell scripts and config files
*.sh text eol=lf
*.bash text eol=lf
*.env* text eol=lf
.npmrc text eol=lf
.nvmrc text eol=lf
.editorconfig text eol=lf
.gitattributes text eol=lf
.gitignore text eol=lf

# Keep Windows batch/PowerShell scripts on CRLF if you ever add them
*.bat text eol=crlf
*.cmd text eol=crlf
*.ps1 text eol=crlf
```

Unfortunately Windows users are required to take an extra step – they have to manually call `git config --local core.autocrlf false`. This is to make sure no CRLF accidentally forces its way into git, which would create a lot of noise for the team and keep everyone busy playing end of line wack-a-mole.

I don't like to ask anyone to remember manual steps, and it is enough for a single person to forget about it, so let's automate this step for the team.

The `package.json` file contains a simple `preinstall` script, which gets invoked automatically before the `npm install` command kicks off:

```json
{
  // ...
  "scripts": {
    "preinstall": "npm run test:tools && ./tools/git-autocrlf.sh",
    "test:tools": "npm run test:tools:shell && npm run test:tools:node",
    "test:tools:shell": "bats -r tools",
    "test:tools:node": "node --test tools/**/*.test.mjs"
    // ...
  },
  "devDependencies": {
    "bats": "^1.13.0"
    // ...
  }
}
```

The `preinstall` script does 2 things:

1. run `npm run test:tools` command, which kicks off the Shell and Node script unit tests
2. run `./tools/git-autocrlf.sh` to set git's local `core.autocrlf` to `false`

This setup uses `bats` to run the shell script tests, and `Node` with the experimental `--test` flag to run the Node js script tests. These run very fast and keep the team's confidence high in the tooling's hygiene.

`.gitignore`:

Code hygiene starts with a strategic decision that defines which files should end up under version control, and which files should be excluded.

```text
# Folders
node_modules
temp
dist
build
coverage
storybook-static

# Files
.DS_Store
Thumbs.db

# Secrets
.env*
!.env.template
!.env.example
```

`.editorconfig`:

```text
# Stop the editor from looking for .editorconfig files in the parent directories
root = true

[*]
# Non-configurable Prettier behaviors
charset = utf-8
insert_final_newline = true
trim_trailing_whitespace = true

# Configurable Prettier behaviors
end_of_line = lf
indent_style = space
indent_size = 2
max_line_length = 80
```

`prettier.config.mjs`:

Prettier automatically loads `.editorconfig` and uses 4 of them to initialise its own settings. Prettier properties should be identical to the `.editorconfig` options in most repos.

```js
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
};

export default config;
```

I kept the mapped Prettier properties in the config file to make it easy to see how Prettier maps the `.editorconfig` options to its own properties. This Prettier config mirrors the `.editorconfig` options, so if you don't see the value in this, feel free to remove lines 2-6 of the config.

`.prettierignore`:

We only want to run formatting checks and enforcement on our own source code, so we tell Prettier to ignore everything else.

```text
# Folders
node_modules
temp
dist
build
coverage
storybook-static
```

`package.json`:

The the `package.json` file defines Prettier as a development dependency, and it defines two Prettier formatting scripts (check and write) that you can run from the CLI using NPM or other Node package managers.

```json
{
  // ...
  "scripts": {
    // ...
    "format:check": "prettier . --check",
    "format:write": "prettier . --write"
  },
  "devDependencies": {
    // ...
    "prettier": "^3.10.3"
  }
}
```

At this point you have the editor config and Prettier set up, and you can run the prettier scripts:

**To install Prettier, run:**

```bash
npm i
```

**Check formatting in your code base, run:**

```bash
npm run format:check
```

**To enforce formatting in your code base, run:**

```bash
npm run format:write
```

---

`.vscode/settings.json`:

```json
{
  "files.eol": "\n",
  "files.insertFinalNewline": true,
  "files.trimFinalNewlines": true,
  "files.trimTrailingWhitespace": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.detectIndentation": false,
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "editor.rulers": [80],
  "editor.wordWrapColumn": 80,
  "editor.wordWrap": "bounded",
  "editor.wrappingIndent": "same",
  "[markdown]": {
    "editor.wordWrap": "bounded"
  }
}
```

`.vscode/extensions.json`:

```json
{ "recommendations": ["dbaeumer.vscode-eslint", "esbenp.prettier-vscode"] }
```

---

- **Prose wrap:** TBA (Markdown, MDX and YAML prose only) [link](https://prettier.io/docs/options#prose-wrap)
- **Quotes:** HTML attributes, CSS and SCSS, JSON uses double quotes, everything else uses single quotes
- **Trailing commas:** `true` by default
- **Bracket spacing:** `"all"`
- **Object wrap:** `preserve` JavaScript and JSON objects wrap into multiple lines for better readability [link](https://prettier.io/docs/options#object-wrap)
- **Arrow function parentheses:** `always` on for TypeScript, `avoid` for JavaScript [link](https://prettier.io/docs/options#arrow-function-parentheses)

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
