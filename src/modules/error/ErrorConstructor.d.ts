interface ErrorConstructor {
  /**
   * Absent on runtimes predating it.
   */
  isError?(candidate: unknown): candidate is Error;
}
