import { defineMetalbrainConfig } from "@auaust/engrenage/metalbrain";

export default defineMetalbrainConfig.at(import.meta.url)({
  compass: "Toolkit provides generic operations and patterns at the level of the language, independent of any project, framework, runtime or use case, and never implements an external format, syntax or protocol. It wraps native features freely to give each common operation one canonical shape, kept the same across every kind of value it applies to, and builds higher-level helpers on that same footing. It favors composition over configuration: one helper per behavioral variant, options only for open-ended inputs, and shared logic extracted into lower helpers, public when they serve a use of their own. Every export runs unchanged in any standard environment without polyfills, and stays tree-shakeable and side-effect free.",
});
