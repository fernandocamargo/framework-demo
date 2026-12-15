import {
  Autocomplete,
  Button,
  Dialog,
  Heading,
  Input,
  Menu,
  SearchField,
} from "react-aria-components";

import { FOCUS } from "./constants";
import { empty } from "./helpers/empty";
import { describe, render } from "./helpers/entries";
import { match } from "./helpers/match";

export default ({
  className,
  commands,
  handlers: { close, select },
  i18n: { available, close: dismiss, field, intro, none, unavailable },
  searchable,
  title,
}) => (
  <Dialog className={className} aria-label={title}>
    <header>
      <Heading slot="title">{title}</Heading>
      <Button aria-label={dismiss} onPress={close}>
        <span aria-hidden="true">×</span>
        {dismiss}
      </Button>
    </header>
    {searchable ? (
      <Autocomplete filter={match}>
        <SearchField aria-label={field}>
          <Input {...FOCUS} placeholder={field} />
        </SearchField>
        <Menu
          aria-label={title}
          items={commands}
          onAction={select}
          renderEmptyState={empty.bind(undefined, none)}
        >
          {render}
        </Menu>
      </Autocomplete>
    ) : (
      <>
        <p>{intro}</p>
        {!!commands.length && (
          <ul>
            {commands.map(describe.bind(undefined, available, unavailable))}
          </ul>
        )}
        {!commands.length && <p>{none}</p>}
      </>
    )}
  </Dialog>
);
