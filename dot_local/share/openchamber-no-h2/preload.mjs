// HTTP/2 off for global fetch: an aborted request leaves a stream behind, and
// undici's idle reaper then throws uncaught and kills the process
// (nodejs/undici#5936, #6143). The dispatcher lives on a global symbol, so this
// copy of undici reaches the one bundled in Node.
import { Agent, setGlobalDispatcher } from "./node_modules/undici/index.js";

setGlobalDispatcher(new Agent({ allowH2: false }));
