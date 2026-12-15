# Death by a Thousand Cuts

A React framework that gives each component a folder and each layer a job. The
Vite compiler wires data, handlers, state, and styles into plain consumer
functions. Consumers write zero hooks in those layers. The same folder contracts
support deterministic tests and generate Storybook stories from examples.

[Creeping normality](https://en.wikipedia.org/wiki/Creeping_normality) describes
how a frontend codebase can degrade one ad-hoc hook, effect, and escape hatch at
a time. The name also references Naked City’s 1992 album
[_Leng Tch'e_](<https://en.wikipedia.org/wiki/Leng_Tch%27e_(album)>).

## Install

Choose one package name. Both aliases pin the canonical version and expose the
same subpaths and commands.

```sh
npm install @everything-dies/death-by-a-thousand-cuts
npm install @everything-dies/dbatc
npm install @everything-dies/dba1000c
```

In a Vite application, set up the compiler against the component source folder.

```ts
import framework, {
  core,
  runtime,
} from "@everything-dies/death-by-a-thousand-cuts/plugin";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    core({ root: "src", runtime }),
    framework({ root: "src", runtime }),
  ],
});
```

Use the selected prefix in imports, such as `@everything-dies/dbatc/plugin` or
`@everything-dies/dba1000c/plugin`. Runtime entrypoints are intended for Vite.
See [Your first feature](https://github.com/fernandocamargo/framework-demo/blob/main/framework/guide.md)
for the component folder conventions.

Run `npx dbatc src/components/example --json` to inspect a component. The
`death-by-a-thousand-cuts` command accepts the same arguments.

## Exports

| Subpath        | Purpose                                |
| -------------- | -------------------------------------- |
| `.`            | Component runtime and injection types  |
| `./ui`         | Optional UI components                 |
| `./session`    | Session store and persistence          |
| `./flags`      | Feature flag snapshots                 |
| `./testing`    | Folder harness and test providers      |
| `./plugin`     | Vite compiler and bundled runtime path |
| `./typescript` | CommonJS TypeScript language plugin    |
| `./storybook`  | Story generation and Vite integration  |
| `./microdata`  | Schema.org microdata validation        |
| `./eslint`     | Framework hook convention rule         |
| `./oxlint`     | Anti-slop rules plugin                 |

Install the optional peers for the integrations you use. `./testing` uses
Testing Library. `./storybook` uses Storybook, MSW, and the MSW Storybook addon.
`./oxlint` uses `@oxlint/plugins`.
