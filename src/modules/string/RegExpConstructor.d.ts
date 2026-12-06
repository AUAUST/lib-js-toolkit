interface RegExpConstructor {
  /**
   * Absent on runtimes predating it.
   */
  escape?(string: string): string;
}
