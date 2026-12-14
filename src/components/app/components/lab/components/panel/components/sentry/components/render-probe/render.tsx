import { isRenderProbeArmed } from "@/services/lab/helpers/probe";

export default ({ className }) => {
  if (isRenderProbeArmed())
    throw new Error("Sentry render-boundary probe from Network lab");

  return <output className={className} hidden />;
};
