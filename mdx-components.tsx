import type { MDXComponents } from "mdx/types";

// Global styles for MDX case studies (required by @next/mdx in the App Router).
const components: MDXComponents = {
  h2: (props) => (
    <h2
      className="mt-10 mb-3 scroll-m-20 text-2xl font-semibold tracking-tight first:mt-0"
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className="mt-8 mb-2 text-lg font-semibold tracking-tight" {...props} />
  ),
  p: (props) => (
    <p className="leading-7 text-muted-foreground [&:not(:first-child)]:mt-4" {...props} />
  ),
  ul: (props) => (
    <ul className="my-4 ml-6 list-disc space-y-2 text-muted-foreground" {...props} />
  ),
  ol: (props) => (
    <ol className="my-4 ml-6 list-decimal space-y-2 text-muted-foreground" {...props} />
  ),
  li: (props) => <li className="leading-7" {...props} />,
  a: (props) => (
    <a
      className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
      {...props}
    />
  ),
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  code: (props) => (
    <code
      className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote className="mt-6 border-l-2 pl-6 italic text-muted-foreground" {...props} />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
