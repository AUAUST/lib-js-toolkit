import type { Rule } from "eslint";

import { replaceCode } from "#extensions/eslint/internals/replaceCode.ts";
import { reportReplacement } from "#extensions/eslint/internals/reportReplacement.ts";
import { rewriteWithHelper } from "#extensions/eslint/internals/rewriteWithHelper.ts";
import type { Native, NativeUse, Relation } from "#extensions/eslint/types";

const closeness = ["equal", "nullsafe", "variant"] as const;

/**
 * Lists the helpers closest to a native, those only related further left out.
 */
function listClosest(covering: readonly Relation[]): readonly Relation[] {
  const closest = closeness.find((relation) => {
    return covering.some((candidate) => candidate.relation === relation);
  });

  return covering.filter(({ relation }) => relation === closest);
}

function report(
  context: Rule.RuleContext,
  { node, native, write, isNullable = false, isDropIn }: NativeUse,
): void {
  const { sourceCode } = context;

  const closest = listClosest(native.covering);

  const offers = closest.flatMap((relation) => {
    const rewrite = (
      write && rewriteWithHelper(sourceCode, node, relation, write)
    );

    return rewrite
      ? {
          ...replaceCode(sourceCode, [rewrite]),
          isDropIn: isDropIn(relation),
          messageId: isNullable && relation.relation === "equal"
            ? "unguarded"
            : relation.relation,
          data: { helper: relation.helper, entry: relation.entry },
        }
      : [];
  });

  const helpers = closest
    .map(({ helper, entry }) => `\`${helper}\` of \`${entry}\``)
    .join(" or ");

  reportReplacement(
    context,
    {
      node,
      messageId: "native",
      data: { native: native.path, helpers },
    },
    offers,
  );
}

/**
 * Defines a rule reporting uses of `natives`, the `kind` of one global, with the
 * helpers closest to them: `listen` creates its listeners, given the natives by
 * path and the function reporting a use.
 *
 * @pure
 */
export function defineNativeRule(
  kind: "methods" | "natives",
  natives: readonly Native[],
  listen: (
    context: Rule.RuleContext,
    byPath: ReadonlyMap<string | undefined, Native>,
    reportUse: (use: NativeUse) => void,
  ) => Rule.RuleListener,
): Rule.RuleModule {
  const byPath = new Map(natives.map((native) => [native.path, native]));

  return {
    meta: {
      type: "suggestion",
      docs: {
        description: `Use toolkit's helpers instead of the ${kind} of \`${natives[0]?.global}\` they cover.`,
      },
      fixable: "code",
      hasSuggestions: true,
      messages: {
        native: "Use {{helpers}} instead of `{{native}}`.",
        equal: "Replace with `{{helper}}` from `{{entry}}`.",
        unguarded: "Replace with `{{helper}}` from `{{entry}}`, which takes no nullish input.",
        nullsafe: "Replace with `{{helper}}` from `{{entry}}`, which also takes a nullish input.",
        variant: "Replace with `{{helper}}` from `{{entry}}`, which behaves differently.",
      },
      schema: [],
    },
    create(context) {
      return listen(context, byPath, (use) => {
        report(context, use);
      });
    },
  };
}
