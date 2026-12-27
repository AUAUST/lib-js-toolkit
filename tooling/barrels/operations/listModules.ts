import type { LoadedConfig, StructureNode } from "@auaust/engrenage/extensions";

function collectDomains(node: StructureNode): StructureNode[] {
  return node.children.flatMap((child) => {
    return [
      ...(child.kind === "domain" && child.public === true ? [child] : []),
      ...collectDomains(child),
    ];
  });
}

/**
 * Lists the public domains of the `modules` namespace, toolkit's modules.
 */
export async function listModules(
  config: LoadedConfig,
): Promise<StructureNode[]> {
  const { src } = await config.resolve("structure");

  if (src == null) {
    return [];
  }

  return src.root.children.flatMap((child) => {
    return child.name === "modules" ? collectDomains(child) : [];
  });
}
