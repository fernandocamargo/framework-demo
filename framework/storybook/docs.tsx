// A component folder's page in Storybook: what the folder holds, what the framework knows of each
// file (what its functions are given, and which sources the component follows because of it),
// its stories and each file's source. Story files describe the folder; this page
// requests its source text when it opens.

import { Primary, Source, Stories, Title } from "@storybook/addon-docs/blocks";
import { Suspense, use, useState } from "react";

import { JOBS } from "./constants.ts";
import type { Folder } from "./types.ts";

export const language = (name: string) =>
  name.endsWith(".json") ? "json" : "tsx";

export const list = (values: string[] | undefined) =>
  values?.length ? values.join(", ") : "—";

export const load = (source: Folder["sources"][number]) => source();

export const read = ({ sources }: Folder) => Promise.all(sources.map(load));

export function FolderDocs({ folder }: { folder: Folder }) {
  const loadSources = read.bind(undefined, folder);
  const [sources] = useState(loadSources);

  return (
    <>
      <Title />
      <p>
        The folder <code>{folder.path}</code>: {folder.files.length} files. It
        follows {list(folder.reads.all)}
        {folder.reads.all.length
          ? ", and nothing else: a change of anything else renders nothing here."
          : ": no source of the framework."}
      </p>
      <h2>Files</h2>
      <table>
        <thead>
          <tr>
            <th>File</th>
            <th>Its job</th>
            <th>Given</th>
            <th>Follows</th>
          </tr>
        </thead>
        {!!folder.files.length && (
          <tbody>{folder.files.map(renderFile.bind(undefined, folder))}</tbody>
        )}
      </table>
      <Primary />
      <Stories />
      <h2>Sources</h2>
      <Suspense fallback={<p>Loading sources…</p>}>
        <ReadSources files={folder.files} sources={sources} />
      </Suspense>
    </>
  );
}

export function renderFile(
  folder: Folder,
  file: { layer: string; name: string },
) {
  return (
    <tr key={file.name}>
      <td>
        <code>{file.name}</code>
      </td>
      <td>{JOBS.get(file.layer)}</td>
      <td>{list(folder.reads.names[file.layer])}</td>
      <td>{list(folder.reads.byLayer[file.layer])}</td>
    </tr>
  );
}

export function ReadSources({
  files,
  sources,
}: {
  files: Folder["files"];
  sources: ReturnType<typeof read>;
}) {
  const loaded = use(sources);

  return <>{files.map(renderSource.bind(undefined, loaded))}</>;
}

export function renderSource(
  sources: Awaited<ReturnType<typeof read>>,
  file: { layer: string; name: string },
  index: number,
) {
  return (
    <section key={file.name}>
      <h3>
        <code>{file.name}</code>
      </h3>
      <Source code={sources[index]?.default} language={language(file.name)} />
    </section>
  );
}
