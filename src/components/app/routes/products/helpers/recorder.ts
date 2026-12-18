export const createRecorderRefs = () => {
  const targets = new Map<string, Set<HTMLElement>>();
  const isConnected = (node: HTMLElement) => node.isConnected;

  const resolveTarget = (id: string): HTMLElement | null => {
    const nodes = [...(targets.get(id) ?? [])].filter(isConnected);

    if (nodes.length > 1) {
      throw new Error(
        `Recorder target "${id}" matched ${nodes.length} connected nodes`,
      );
    }

    return nodes[0] ?? null;
  };

  const createRef = (id: string, capture: boolean) => {
    const nodes = new Set<HTMLElement>();
    targets.set(id, nodes);

    return (node: HTMLElement | null) => {
      if (!node) {
        return;
      }

      if (!("__showcaseRecorder" in window)) {
        Object.defineProperty(window, "__showcaseRecorder", {
          value: Object.freeze({
            contractId: "showcase-product-search@1",
            resolveTarget,
          }),
        });
      }

      nodes.add(node);

      if (capture) {
        node.setAttribute("data-flow-id", id);
      }

      return () => {
        nodes.delete(node);

        if (capture) {
          node.removeAttribute("data-flow-id");
        }
      };
    };
  };

  const refs = {
    "products.applyFilters": createRef("products.applyFilters", true),
    "products.search": createRef("products.search", true),
    "products.status": createRef("products.status", false),
  };

  return (id: keyof typeof refs) => {
    if (
      import.meta.env.VITE_RECORDER_POC !== "1" ||
      typeof window === "undefined" ||
      !["127.0.0.1", "localhost"].includes(window.location.hostname)
    ) {
      return undefined;
    }

    return refs[id];
  };
};

export const recorderRef = createRecorderRefs();
