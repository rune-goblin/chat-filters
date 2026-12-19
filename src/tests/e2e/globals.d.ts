// Foundry's runtime globals, reached inside page.evaluate. Loose on purpose: the e2e tsconfig
// leaves fvtt-types out.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-var
  var game: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-var
  var ui: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-var
  var foundry: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-var
  var CONST: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-var
  var CONFIG: any;
}

export {};
