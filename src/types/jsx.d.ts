// Declaration file for .jsx modules
// This allows importing .jsx files without explicit type declarations
// Type: any for simplicity in mixed .jsx/.tsx codebase
/* eslint-disable @typescript-eslint/no-explicit-any */

declare module '*.jsx' {
  const content: any;
  export default content;
}
