import PostHogNode from "posthog-node";

let client: PostHogNode | null = null;
let clientInitialized = false;

export const initServerAnalytics = (apiKey: string, host = "https://app.posthog.com") => {
  if (!clientInitialized) {
    client = new PostHogNode(apiKey, { host });
    clientInitialized = true;
  }
  return client!;
};

export const getServerAnalytics = () => {
  if (!clientInitialized || !client) {
    throw new Error("PostHog server analytics not initialized");
  }
  return client;
};

let browserInitPromise: Promise<typeof import("posthog-js") | null> | null = null;

export interface ClientAnalyticsOptions {
  apiKey: string;
  host?: string;
}

export const initClientAnalytics = async ({ apiKey, host }: ClientAnalyticsOptions) => {
  if (!browserInitPromise) {
    browserInitPromise = import("posthog-js").then((mod) => {
      const posthog = mod.default;
      posthog.init(apiKey, {
        api_host: host ?? "https://app.posthog.com",
        capture_pageleave: true,
        capture_pageview: true
      });
      return mod;
    });
  }
  return browserInitPromise;
};

export const captureServerEvent = (distinctId: string, event: string, properties?: Record<string, unknown>) => {
  if (!clientInitialized || !client) {
    return;
  }
  client.capture({ distinctId, event, properties });
};

