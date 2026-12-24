React Foundry - Docs Components
===============================

React components for use in documentation.


Using this package
------------------

First install the package into your project:

```shell
npm install -S @react-foundry/docs-components
```

Then use it in your code as follows:

```js
import docsComponents from '@react-foundry/docs-components';

// WRITEME

```


### Showing the source of stories

`Canvas` shows the code of a story by regenerating it from the rendered
elements. It cannot do that for stories with functions in their props, so it
needs their original source. Add our Vite plugin to provide it:

```js
import { defineConfig } from 'vite';
import { storySource } from '@react-foundry/docs-components/vite';

export default defineConfig({
  plugins: [
    storySource()
  ]
});
```


Working on this package
-----------------------

Before working on this package you must install its dependencies using
the following command:

```shell
pnpm install
```


### Building

```shell
npm run build
```


### Clean-up

```shell
npm run clean
```
