"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function NotificationTrigger() {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const sendNotification = async () => {
    setLoading(true);
    setStatus(null);
    try {
      const response = await fetch("/api/notify", { method: "POST" });
      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload?.message ?? "Unable to send notification");
      }
      setStatus("Push notification queued for subscribers.");
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Unable to trigger notification.";
      setStatus(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-surface flex flex-col gap-3 p-5">
      <div>
        <p className="text-sm font-semibold text-text-main">OneSignal broadcast</p>
        <p className="text-xs text-text-muted">
          Sends “New FinAware Weekly Update” to every subscribed browser/PWA.
        </p>
      </div>
      {status && <p className="text-sm text-text-muted">{status}</p>}
      <Button onClick={sendNotification} loading={loading}>
        Send push notification
      </Button>
    </div>
  );
}

