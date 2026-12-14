import {
  armReadProbe,
  armRenderProbe,
  disarmReadProbe,
  disarmRenderProbe,
} from "@/services/lab/helpers/probe";

export const probeHandler = () => () => {
  throw new Error("Sentry handler-surface probe from Network lab");
};

export const probeRead =
  ({ state: { send } }) =>
  () => {
    disarmRenderProbe();
    armReadProbe();
    send({ type: "armRead" });
  };

export const probeRender =
  ({ state: { send } }) =>
  () => {
    disarmReadProbe();
    armRenderProbe();
    send({ type: "armRender" });
  };

export const reset =
  ({ state: { send } }) =>
  () => {
    disarmReadProbe();
    disarmRenderProbe();
    send({ type: "reset" });
  };
