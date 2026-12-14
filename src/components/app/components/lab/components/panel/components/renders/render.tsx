import { Button } from "react-aria-components";

import { renderEntries } from "./helpers/entries";
import { isEmpty, listEntries } from "./helpers/format";

export default ({
  className,
  handlers: { reset, toggle },
  i18n: {
    commits: formatCommits,
    empty: { off: emptyOff, on: emptyOn },
    folders: formatFolders,
    intro,
    listLabel,
    reset: resetLabel,
    status: { off: statusOff, on: statusOn },
    title,
    toggle: toggleLabel,
  },
  state: {
    context: { commits, folders },
    on,
  },
}) => {
  const entries = listEntries(folders);

  return (
    <section className={className} aria-label={title}>
      <p>{intro}</p>
      <div>
        <label>
          <input
            aria-checked={on}
            checked={on}
            onChange={toggle}
            role="switch"
            type="checkbox"
          />
          {toggleLabel}
        </label>
        <Button isDisabled={commits === 0} onPress={reset}>
          {resetLabel}
        </Button>
      </div>
      <dl>
        <div>
          <dt>{formatCommits({ count: commits })}</dt>
          <dd data-active={on}>{on ? statusOn : statusOff}</dd>
        </div>
        <div>
          <dt>{formatFolders({ count: entries.length })}</dt>
          <dd>{entries.length}</dd>
        </div>
      </dl>
      <ol aria-label={listLabel}>
        {isEmpty(entries) && <li data-empty="">{on ? emptyOn : emptyOff}</li>}
        {renderEntries(entries)}
      </ol>
    </section>
  );
};
