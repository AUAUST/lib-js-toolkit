const nativeTagPattern = /^\s*(?:\/\*)?\*\s*@native\b[\t ]*(?<body>.*?)\s*(?:\*\/)?$/gmu;

/**
 * Lists the bodies of the `@native` tags in `source`, whatever declaration
 * carries them.
 */
export function listNativeTags(source: string): readonly string[] {
  return Array.from(source.matchAll(nativeTagPattern), ({ groups }) => {
    return groups?.["body"] ?? "";
  });
}
