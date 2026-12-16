import { STEPS } from "@/components/app/components/tour/components/panel/state";

export const describe = (
  steps: Record<(typeof STEPS)[number], { text: string; title: string }>,
  flags: boolean[],
) => {
  const index = flags.findIndex(Boolean);
  const name = STEPS[index];

  return {
    count: STEPS.length,
    index: index + 1,
    name,
    text: name ? steps[name].text : "",
    title: name ? steps[name].title : "",
  };
};
