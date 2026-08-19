import type { MDXComponents } from "mdx/types";
import Cite from "@/components/Cite";
import GlossaryTerm from "@/components/GlossaryTerm";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { Cite, GlossaryTerm, ...components };
}
