# Drop-in code formatting setup

This is a simple and effective code formatting setup, which works out of the box. It has helped me and my teams on many projects of different shapes and size. Feel free to use it keep your project files easily readable by everyone.

The tools and techniques in this repo solve problems I have experienced on various enterprise projects – problems which normally don't seem important until they cause confusion and cost time for the entire team. I like to get ahead of these issues, and I hope you will find this setup useful in your team's projects.

## What you get

Code formatting that makes sense for the most popular web development formats.

A setup that most developers and coding agents already happily use.

This setup makes sure that your project files are formatted exactly the same way, no matter who touched what file on what operating system – developer or coding agent.

VS Code settings make the developer experience awesome - files are automatically formatted on save. Other compatible editors work also.

A pre-commit hook runs a formatting check automatically on staged file changes to make sure the checks run when needed and they run fast.

An automatic formatting check runs in your CI – exactly [like this one](https://github.com/robpataki/drop-in-code-formatting-setup/actions/runs/53031187685/job/164207739242#step:5:7).

## Supported file formats

The setup works with most file formats a typical ECMAScript-driven web app project uses:

- **Markdown** (`.md`) for documentation and shared standards
- **JavaScript** (`.js`, `.mjs`, `.jsx`) and **TypeScript** (`.ts`, `mts`, `.tsx`) for features, components and tests
- **CSS** (`.css`) and **Sass** (`.scss`) for stylesheets
- **Shell** scripts and **Bats** (Bash Automated Testing System) files (`.sh`, `.bats`) for automation
- **JSON** (`.json`) and **Yaml** (`.yml`, `.yaml`) files for structured data and tool config
- **HTML** looks pretty in **Astro**, **Vue**, **Angular** and **React**

Code blocks within markdown documents use the same formatting as in their standalone files.

## Solid foundations

This setup runs on Prettier and it sticks with its default formatting settings:

- **Indentation:** 2 spaces for (every file)
- **Preferred line length:** 80 characters
- **End of line characters:** LF (line feed)

Markup, JSON and Yaml uses double quotes, everything else use single quotes.

## Line endings sorted

Line endings (a.k.a. end of line characters) are defined in the Git configuration, `EditorConfig`, and the VS Code settings. All major operating systems (Windows, macOS, Linux) format the project's files exactly same way.

## How to customise

TBA

## How to use

### Step 1 – Copy the files into your project

```text
repo/
└── .github/
│   └── workflows/
│       └── ci.yml
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── .editorconfig
├── .gitattributes
├── .gitignore
├── lefthook.yml
├── package.json
└── prettier.config.mjs
```

You can ignore the `package-lock.json` file, because you'll create your own in step 2 if you use NPM – and if you use. different package manager you won't need this one anyway.

### Step 2 – Install the dependencies

```bash
npm i
```

If you prefer a package manager different to NPM (for example `pnpm` or `yarn`), you'll have to update the `package.json` file and the GitHub `ci.yml` file. This is to make sure the CI pipeline and the team's local environments use the same package manager.

### Step 3 - Change the config

If your team prefers a different or a more granular configuration, feel free to update the settings:

1. Change the **EditorConfig** options in the `.editorconfig` file
2. Update the **Prettier** configuration to match in `prettier.config.mjs`, or simply remove the matching mapped options if you don't want to keep any duplication
3. The configuration in the VS Code `settings.json` file is necessary as VS Code doesn't automatically read the `.editorconfig` file. Other than telling VS Code about the basic EditorConfig, we have visual guidance, soft wrapping enforcement on markdown files and Prettier formatting enforcement on save.
4. If you use GitLab, simply replace the GitHub `ci.yml` file with a `.gitlab-ci.yml` file that contains:

```yaml
image: node:lts

stages:
  - test

format:
  stage: test
  cache:
    key:
      files:
        - package-lock.json
    paths:
      - .npm/
  script:
    - npm ci --cache .npm --prefer-offline
    - npm run format:check
  rules:
    - if: $CI_PIPELINE_SOURCE == 'merge_request_event'
    - if: $CI_COMMIT_BRANCH
```

## Formatting scenarios

The [SCENARIOS document](./SCENARIOS.md) contains the key developer and coding agent scenarios and edge cases this setup caters for.
