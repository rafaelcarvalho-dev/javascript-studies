# JavaScript Studies

Exercises and studies from my self-study path in JavaScript, solved and tested in the terminal with Node.js.

> **Note:** This repository was created for study purposes only.

Built with plain JavaScript, with no frameworks and no external dependencies, focusing on programming logic, small functions with a single responsibility, and clean, readable code.

## What's inside

One folder per topic, and inside each folder the exercises are numbered (`ex001.js`, `ex002.js`, ...):

| Folder | Topic |
| --- | --- |
| `basics/` | Conditionals, loops, and simple math |
| `functions/` | Functions, parameters, callbacks, and terminal input with `readline` |
| `objects/` | Objects and classes |
| `arrays/` | Array methods such as `map`, `filter`, `find`, `some`, and `reduce` |
| `async/` | Promises, `setTimeout`, `async`/`await`, and error handling |
| `modules/` | ES modules with `import` and `export` (exercises with more than one file) |

## Project structure

```
javascript-studies/
├── basics/
│   ├── ex001.js
│   └── ...
├── functions/
├── objects/
├── arrays/
├── async/
├── modules/
│   └── ex001/            # exercise with more than one file
│       ├── app.mjs
│       └── process.mjs
├── .gitignore
├── package.json
└── README.md
```

## Requirements

- [Node.js](https://nodejs.org/) 18 or higher

Check your installation:

```bash
node -v
```

## Running locally

The project has no dependencies, so `npm install` is not needed.

```bash
git clone https://github.com/rafaelcarvalho-dev/javascript-studies.git
cd javascript-studies
```

Then run any exercise with Node:

```bash
node basics/ex001.js
node arrays/ex002.js
```

Exercises that use `readline` wait for input in the terminal. An exercise with more than one file is run from its entry file:

```bash
node modules/ex001/process.mjs
```

## Adding a new exercise

1. Pick the folder of the topic, or create a new one with a lowercase English name.
2. Check the last number in that folder (`ls arrays`) and create the next file, for example `arrays/ex006.js`.
3. If the exercise needs more than one file, create a folder with the same pattern (for example `modules/ex002/`) and put the files inside.
4. Run it with `node arrays/ex006.js`.

The table above lists folders, not files, so the README only changes when a new topic folder is created.

## Commit convention

This repository follows [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add arrays ex006
```

## Technologies

- JavaScript
- Node.js
- Git and GitHub

## Related repositories

- [javascript-exercises](https://github.com/rafaelcarvalho-dev/javascript-exercises): exercise lists from the ADS program, running in the browser
- [pr-analyzer](https://github.com/rafaelcarvalho-dev/pr-analyzer): CLI that checks a GitHub Pull Request against review rules

## Next steps

- Add a DDD lookup project that consumes the BrasilAPI with the Fetch API
- Keep adding exercises as I study new topics

## Author

**Rafael Carvalho** — [GitHub](https://github.com/rafaelcarvalho-dev) · [LinkedIn](https://www.linkedin.com/in/rafael-carvalho-95860a3b0/)
