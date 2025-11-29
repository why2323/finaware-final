import { NextResponse } from "next/server";
import { handleRouteError, requireAdminSession } from "@/lib/auth";

export async function POST() {
  try {
    await requireAdminSession();
    const appId = process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID;
    const apiKey = process.env.ONESIGNAL_REST_API_KEY;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://finaware.app";

    if (!appId || !apiKey) {
      return NextResponse.json(
        { message: "OneSignal keys are missing." },
        { status: 400 }
      );
    }

    const response = await fetch("https://onesignal.com/api/v1/notifications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${apiKey}`,
      },
      body: JSON.stringify({
        app_id: appId,
        included_segments: ["All"],
        headings: { en: "New FinAware Weekly Update" },
        contents: { en: "Check out this week’s Market & AI insights." },
        url: siteUrl,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return NextResponse.json(error, { status: response.status });
    }

    const payload = await response.json();
    return NextResponse.json(payload);
  } catch (error) {
    return handleRouteError(error);
  }
}

