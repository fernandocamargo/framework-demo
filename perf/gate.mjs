// Gate the routes on consumer renders and component identity.

import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

import { gateLabel } from "./evidence.mjs";
import { MAP_STEPS } from "./maps.mjs";
import { isUnexpectedRender } from "./stock.mjs";
import { played, unexpectedDiscards } from "./totals.mjs";
import { select } from "./visits.mjs";

const here = (file) => path.join(import.meta.dirname, file);

const root = path.join(import.meta.dirname, "..");
const engines = ["chromium", "webkit", "firefox"];
const runs = Number(process.env.RUNS ?? 3);
const routes = select(process.env.VISIT);

// Each route also as a first visit in Portuguese and dark, where thrown
// away renders showed and English visits never did.
const visits = [
  ...routes.map((visit) => ({ seed: undefined, visit })),
  ...routes.map((visit) => ({ seed: "pt-BR/dark", visit })),
];

const node = (args, env = {}) =>
  spawnSync(process.execPath, args, {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, ...env },
  });

const fail = (message, output = "") => {
  console.error(`${output}\n${message}`.trim());
  process.exitCode = 1;
};

if (!process.argv.includes("--no-build")) {
  const vite = path.join(root, "node_modules/vite/bin/vite.js");

  const built = node([
    vite,
    "build",
    "--config",
    "perf/vite.config.ts",
    "--logLevel",
    "warn",
  ]);

  if (built.status !== 0) {
    fail("The perf build failed.", built.stdout + built.stderr);
    process.exit();
  }
}

for (const { seed, visit } of visits) {
  const route = visit === "maps" ? "observatory" : visit;
  const name = seed ? `${visit} ${seed}` : visit;
  const owner = `components/app/routes/${route}`;

  const cold =
    visit === "maps"
      ? "open Maps"
      : visit === "stock"
        ? "open Stock"
        : "open the exchange-rate report";

  for (const engine of engines)
    for (let ordinal = 1; ordinal <= runs; ordinal++) {
      const label = gateLabel(
        engine,
        seed ? `${visit}-${seed.replace("/", "-")}` : visit,
        ordinal,
      );

      const settings = {
        ENGINE: engine,
        LABEL: label,
        RUNS: "1",
        VISIT: visit,
      };

      if (seed) settings.SEED = seed;

      const result = node([here("cycles.mjs")], settings);

      const output = result.stdout + result.stderr;

      if (result.status !== 0) {
        fail(
          `${engine} ${name}, run ${ordinal}: the flow did not run.`,
          output,
        );
        continue;
      }

      const [run] = JSON.parse(
        readFileSync(here(`out/${label}/runs.json`), "utf8"),
      );

      const trace = JSON.parse(
        readFileSync(here(`out/${label}/cycles.json`), "utf8"),
      );

      if (!played(run)) {
        fail(
          `${engine} ${name}, run ${ordinal}: a check failed or the page raised an error.`,
          output,
        );
        continue;
      }

      if (
        !trace.calls.some((call) => call.path === owner && call.kept) ||
        !trace.commits.some(({ components }) =>
          components.some(
            ({ frameworkRender, name }) => frameworkRender && name === owner,
          ),
        )
      ) {
        fail(
          `${engine} ${name}, run ${ordinal}: the route render was not recorded.`,
          output,
        );
        continue;
      }

      const routeUnmounts = trace.unmounts.filter(
        ({ phase }) => phase !== cold,
      );

      console.log(
        `${engine} ${name}, run ${ordinal}/${runs}: ${run.misses} misses; ${run.frameworkAgain} consumer rerenders, ${run.frameworkUnchanged} unchanged; ${run.thrown} discarded calls; ${routeUnmounts.length} component unmounts after startup`,
      );

      if (run.thrown !== 0) {
        const discarded = unexpectedDiscards(trace, { cold, owner });

        if (discarded.length > 0) {
          fail(
            `${engine} ${name}, run ${ordinal}: discarded render calls: ${discarded.map(({ path }) => path).join(", ")}.`,
            output,
          );
        }
      }

      if (
        run.frameworkUnchanged !== 0 ||
        (visit === "report" && run.frameworkAgain !== 0) ||
        (visit === "stock" &&
          trace.calls.some(isUnexpectedRender.bind(undefined, cold))) ||
        (visit === "maps" &&
          trace.calls.some(
            (call) =>
              call.kept &&
              call.phase !== cold &&
              call.path !==
                MAP_STEPS.find((step) => step.name === call.phase)?.render,
          ))
      )
        fail(
          `${engine} ${name}, run ${ordinal}: a consumer rendered unexpectedly.`,
          output,
        );

      if (routeUnmounts.length)
        fail(
          `${engine} ${name}, run ${ordinal}: the in-page flow unmounted components: ${routeUnmounts.map(({ name }) => name).join(", ")}.`,
          output,
        );
    }
}

if (process.exitCode) process.exit();

console.log(
  `All ${engines.length * runs * visits.length} route runs passed with zero unexpected renders, discarded calls, and navigation unmounts.`,
);
