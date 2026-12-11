// Spec-up-T 2.1.0 exits on the first completed render when nowatch is true.
// With two documents, this can leave the second HTML or its figure stale.
// Ignore only a successful early exit and allow the event loop to finish both.
const exit = process.exit.bind(process);
process.exit = (code) => {
  if (code !== 0) exit(code);
};
require('spec-up-t/index.js')({ nowatch: true });
