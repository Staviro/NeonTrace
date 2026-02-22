import { NeonTrace, NeonTraceTargets } from "./content/lib/neon-trace.mjs";

const trace = new NeonTrace({
  level: "debug",
  target: NeonTraceTargets.terminal,
});

trace.info("Setup complete!");
