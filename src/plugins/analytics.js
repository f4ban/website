// Load analytics lazily so an ad blocker or network failure never breaks the app.
const initAnalytics = async () => {
  try {
    const { init } = await import("@plausible-analytics/tracker");

    init({
      domain: "markl.dev",
      endpoint: "https://track.markl.dev/api/event",
    });
  } catch {
    // Analytics is optional; ignore blocked requests.
  }
};

initAnalytics();
