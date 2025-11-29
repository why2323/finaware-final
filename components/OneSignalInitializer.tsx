"use client";

import { useEffect } from "react";

type OneSignalQueue = Array<() => void> & {
  init?: (options: Record<string, unknown>) => void;
};

function getOneSignalQueue(): OneSignalQueue {
  const globalWindow = window as typeof window & { OneSignal?: OneSignalQueue };
  if (!globalWindow.OneSignal) {
    globalWindow.OneSignal = [] as OneSignalQueue;
  }
  return globalWindow.OneSignal;
}

export function OneSignalInitializer() {
  useEffect(() => {
    const appId = process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID;
    if (!appId) return;

    if (!("OneSignal" in window)) {
      const script = document.createElement("script");
      script.src = "https://cdn.onesignal.com/sdks/OneSignalSDK.js";
      script.async = true;
      document.body.appendChild(script);
    }

    const init = () => {
      const OneSignal = getOneSignalQueue();
      OneSignal.push(function () {
        OneSignal.init?.({
          appId,
          safari_web_id: "",
          notifyButton: { enable: false },
          allowLocalhostAsSecureOrigin: true,
        });
      });
    };

    const readyInterval = window.setInterval(() => {
      const globalWindow = window as typeof window & { OneSignal?: OneSignalQueue };
      if (globalWindow.OneSignal) {
        window.clearInterval(readyInterval);
        init();
      }
    }, 300);

    return () => window.clearInterval(readyInterval);
  }, []);

  return null;
}

