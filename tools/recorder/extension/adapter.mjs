const contract = "showcase-product-search@1";
const names = ["products.search", "products.applyFilters"];

const selectors = (id) =>
  new Set(
    [id, id.replaceAll(".", String.raw`\.`)].flatMap((value) => [
      `[data-flow-id='${value}']`,
      `[data-flow-id="${value}"]`,
      `pierce/[data-flow-id='${value}']`,
      `pierce/[data-flow-id="${value}"]`,
    ]),
  );

const searchSelectors = selectors(names[0]);
const applySelectors = selectors(names[1]);

const isObject = (value) =>
  value !== null &&
  value !== undefined &&
  Object.getPrototypeOf(value) === Object.prototype;

const matchesTarget = (step, known) =>
  Array.isArray(step.selectors) &&
  step.selectors.some(
    (selector) =>
      Array.isArray(selector) &&
      selector.length === 1 &&
      known.has(selector[0]),
  );

function isProductPath(url) {
  try {
    const parsed = new URL(url);

    return (
      parsed.protocol === "http:" &&
      ["127.0.0.1", "localhost"].includes(parsed.hostname) &&
      parsed.port === "5181" &&
      parsed.pathname === "/products"
    );
  } catch {
    return false;
  }
}

function validEvents(events, expectedNavigation) {
  return (
    events === undefined ||
    (Array.isArray(events) &&
      (events.length === 0 ||
        (events.length === 1 &&
          events[0]?.type === "navigation" &&
          expectedNavigation?.(events[0].url))))
  );
}

function mainFrame(step) {
  return (
    step.frame === undefined ||
    (Array.isArray(step.frame) && step.frame.length === 0)
  );
}

function validStep(step, type, expectedNavigation) {
  return (
    step.type === type &&
    step.target === "main" &&
    mainFrame(step) &&
    validEvents(step.assertedEvents, expectedNavigation)
  );
}

function validNavigate(step, localProduct) {
  return (
    isObject(step) &&
    step.type === "navigate" &&
    (step.target === undefined || step.target === "main") &&
    mainFrame(step) &&
    localProduct(step.url) &&
    validEvents(step.assertedEvents, (url) => url === step.url)
  );
}

export function convertRecording(recording) {
  if (
    !isObject(recording) ||
    !Array.isArray(recording.steps) ||
    recording.steps.length > 200
  )
    throw Error("invalid");
  const steps = recording.steps;
  let index = 0;

  if (steps[index]?.type === "setViewport") index++;
  const nav = steps[index];

  if (!validNavigate(nav, isProductPath)) throw Error("navigation");

  const origin = new URL(nav.url).origin;

  const sameProducts = (url) =>
    isProductPath(url) && new URL(url).origin === origin;

  index++;
  let changes = 0;
  let applied = false;

  for (; index < steps.length; index++) {
    const step = steps[index];

    if (!isObject(step)) throw Error("step");

    if (
      validStep(step, "click") &&
      !applied &&
      matchesTarget(step, searchSelectors)
    )
      continue;

    if (
      validStep(step, "change") &&
      !applied &&
      matchesTarget(step, searchSelectors)
    ) {
      changes++;
      continue;
    }

    if (
      validStep(step, "click", sameProducts) &&
      changes > 0 &&
      !applied &&
      matchesTarget(step, applySelectors)
    ) {
      applied = true;
      continue;
    }

    if (
      applied &&
      index === steps.length - 1 &&
      validNavigate(step, sameProducts)
    )
      continue;
    throw Error("step");
  }

  if (!changes || !applied) throw Error("incomplete");

  return { contract, steps: [...names], version: 1 };
}

export function exportRecordingText(recording) {
  try {
    return JSON.stringify(convertRecording(recording), null, 2);
  } catch {
    return JSON.stringify({ error: "unsupported-recording" });
  }
}

export function validateDraft(value) {
  return (
    isObject(value) &&
    Object.keys(value).sort().join(",") === "contract,steps,version" &&
    value.version === 1 &&
    value.contract === contract &&
    Array.isArray(value.steps) &&
    value.steps.length === 2 &&
    value.steps[0] === names[0] &&
    value.steps[1] === names[1]
  );
}

export function approveDraft(draft, query, expected) {
  if (
    !validateDraft(draft) ||
    !["lamp", "lamp b"].includes(query) ||
    !["oneLamp", "threeLamps"].includes(expected)
  )
    throw Error("invalid");

  return { contract, expected, query, steps: [...names], version: 1 };
}
