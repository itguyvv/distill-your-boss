#!/usr/bin/env node
// Local, read-only periodic review. Redirect stdout to a private sink.
const { run } = require("./runtime");
const interval = Number(process.argv[2] || 3600);
if (!Number.isInteger(interval) || interval < 60 || interval > 86400)
  throw Error("Interval in seconds: 60–86400");
function tick() {
  try {
    console.log(
      JSON.stringify({ at: new Date().toISOString(), ...run("review", {}) }),
    );
  } catch (e) {
    console.error("Review unavailable:", e.message);
  }
}
tick();
if (!process.argv.includes("--once")) setInterval(tick, interval * 1000);
