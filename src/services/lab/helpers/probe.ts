export const probes = { read: false, render: false };

export const armReadProbe = () => {
  probes.read = true;
};

export const disarmReadProbe = () => {
  probes.read = false;
};

export const isReadProbeArmed = () => probes.read;

export const armRenderProbe = () => {
  probes.render = true;
};

export const disarmRenderProbe = () => {
  probes.render = false;
};

export const isRenderProbeArmed = () => probes.render;
