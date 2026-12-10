export interface AdsterraSlot {
  key: string;
  width: number;
  height: number;
}

interface AdsterraOptions extends AdsterraSlot {
  format: "iframe";
  params: Record<string, never>;
}

let adScriptQueue: Promise<void> = Promise.resolve();

export const mountAdsterraAd = (container: HTMLDivElement, slot: AdsterraSlot) => {
  let cancelled = false;
  let activeScript: HTMLScriptElement | undefined;
  let releaseQueue: (() => void) | undefined;

  const load = () => new Promise<void>((resolve) => {
    if (cancelled || !container.isConnected) {
      resolve();
      return;
    }

    container.replaceChildren();
    const options: AdsterraOptions = {
      ...slot,
      format: "iframe",
      params: {},
    };
    (window as Window & { atOptions?: AdsterraOptions }).atOptions = options;

    const script = document.createElement("script");
    activeScript = script;
    script.src = `https://www.highperformanceformat.com/${slot.key}/invoke.js`;
    script.async = true;
    script.dataset.cfasync = "false";

    const finish = () => {
      if (activeScript === script) {
        releaseQueue = undefined;
      }
      resolve();
    };
    releaseQueue = finish;
    script.addEventListener("load", finish, { once: true });
    script.addEventListener("error", finish, { once: true });
    container.appendChild(script);
  });

  adScriptQueue = adScriptQueue.then(load, load);

  return () => {
    cancelled = true;
    activeScript?.remove();
    releaseQueue?.();
    container.replaceChildren();
  };
};