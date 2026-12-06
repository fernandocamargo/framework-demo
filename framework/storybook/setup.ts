import { afterEach, beforeEach } from "vitest";

import { observe, verify } from "./errors.ts";

beforeEach(observe);

afterEach(verify);
