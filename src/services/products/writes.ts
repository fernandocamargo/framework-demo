import { remove as omit } from "./helpers/deletions";
import { deplete, empty, replace, revise } from "./helpers/stock";
import {
  create,
  get,
  remove,
  search,
  sellOut,
  setPrice,
  setStock,
  update,
} from "./index";

export const writes = () => [
  {
    operation: setStock,
    reads: [
      { operation: search, update: replace },
      { operation: get, update: revise },
    ],
  },
  {
    operation: sellOut,
    reads: [
      { invalidate: false, operation: search, update: empty },
      { invalidate: false, operation: get, update: deplete },
    ],
  },
  {
    operation: update,
    reads: [
      { operation: search, update: replace },
      { operation: get, update: revise },
    ],
  },
  {
    operation: setPrice,
    reads: [
      { operation: search, update: replace },
      { operation: get, update: revise },
    ],
  },
  { operation: create, reads: [{ operation: search }] },
  {
    operation: remove,
    reads: [{ operation: search, update: omit }, { operation: get }],
  },
];
