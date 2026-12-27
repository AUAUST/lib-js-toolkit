import type {
  ParserServices,
  ParserServicesWithTypeInformation,
} from "@typescript-eslint/parser";
import type { SourceCode } from "eslint";

/**
 * Reads what the parser tells about the types of a file.
 *
 * @throws {Error} when the file is linted without type information.
 */
export function readTypeServices({
  parserServices,
}: SourceCode): ParserServicesWithTypeInformation {
  const services = parserServices as Partial<ParserServices>;

  if (services.program == null) {
    throw new Error(
      "This rule needs type information: lint the file with `@typescript-eslint/parser` and its `projectService` option.",
    );
  }

  return services as ParserServicesWithTypeInformation;
}
