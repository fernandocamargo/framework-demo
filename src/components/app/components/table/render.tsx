import { Group } from "react-aria-components";

import { createColumn } from "./helpers/columns";

export default ({ caption, children, className, columns }) => (
  <Group className={className} aria-label={caption} tabIndex={0}>
    <table>
      <caption>{caption}</caption>
      <thead>{!!columns.length && <tr>{columns.map(createColumn)}</tr>}</thead>
      <tbody>{children}</tbody>
    </table>
  </Group>
);
