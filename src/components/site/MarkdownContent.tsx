import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  type ReactElement,
  type ReactNode,
} from "react";
import type { Components } from "react-markdown";
import { headingId } from "@/lib/docs";

/** The plain text inside rendered markdown, for heading ids. */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return Children.toArray(node).map(textOf).join("");
}

/** A node of the markdown syntax tree, as much of it as the table renderer reads. */
type TreeNode = { type: string; tagName?: string; value?: string; children?: TreeNode[] };

const treeText = (node: TreeNode): string =>
  node.type === "text" ? (node.value ?? "") : (node.children ?? []).map(treeText).join("");

/** The text of a table's header cells, in order. */
function headerLabels(table: TreeNode | undefined): string[] {
  const thead = table?.children?.find((c) => c.tagName === "thead");
  const row = thead?.children?.find((c) => c.tagName === "tr");
  return (row?.children ?? []).filter((c) => c.tagName === "th").map((c) => treeText(c).trim());
}

/** Each table's column names, so its cells can label themselves when rows stack on a phone. */
const TableHeaders = createContext<string[]>([]);

function LabelledRow({ children }: { children: ReactNode }) {
  const headers = useContext(TableHeaders);
  let column = 0;
  return (
    <tr className="hover:bg-accent">
      {Children.map(children, (cell) =>
        isValidElement(cell)
          ? cloneElement(cell as ReactElement<{ "data-label"?: string }>, {
              "data-label": headers[column++] ?? "",
            })
          : cell,
      )}
    </tr>
  );
}

/** A heading with an id (for the table of contents) and a # link that appears on hover. */
function Anchored({ level, children }: { level: 2 | 3; children: ReactNode }) {
  const id = headingId(textOf(children));
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Tag
      id={id}
      className={
        level === 2
          ? "group mt-14 scroll-mt-28 border-t border-border pt-10 text-2xl font-semibold tracking-tight first:mt-0"
          : "group mt-9 scroll-mt-28 text-lg font-semibold tracking-tight"
      }
    >
      {children}
      <a
        href={`#${id}`}
        aria-label="Link to this section"
        className="ml-2 font-normal text-foreground opacity-0 transition-opacity group-hover:opacity-100"
      >
        #
      </a>
    </Tag>
  );
}

export const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">{children}</h1>
  ),
  h2: ({ children }) => <Anchored level={2}>{children}</Anchored>,
  h3: ({ children }) => <Anchored level={3}>{children}</Anchored>,
  p: ({ children }) => <p className="leading-relaxed text-muted-foreground">{children}</p>,
  ul: ({ children }) => (
    <ul className="list-disc space-y-2 pl-6 text-muted-foreground">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal space-y-2 pl-6 text-muted-foreground">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  code: ({ className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className || "");
    if (match) {
      return (
        <pre className="overflow-x-auto rounded-xl border border-border bg-[#0b0d0f] p-4 font-mono text-[13px] leading-relaxed">
          <code className={className} {...props}>
            {children}
          </code>
        </pre>
      );
    }
    return (
      <code className="rounded bg-surface-2 px-1.5 py-0.5 text-[0.9em] text-foreground" {...props}>
        {children}
      </code>
    );
  },
  // Below sm, styles.css stacks each row into a card and labels every cell with its column name.
  table: ({ node, children }) => (
    <TableHeaders.Provider value={headerLabels(node as TreeNode | undefined)}>
      <div className="md-table overflow-x-auto rounded-lg border border-border">
        <table className="w-full border-collapse text-left">{children}</table>
      </div>
    </TableHeaders.Provider>
  ),
  thead: ({ children }) => (
    <thead className="border-b border-border bg-surface-2 text-xs text-muted-foreground">
      {children}
    </thead>
  ),
  tbody: ({ children }) => <tbody className="divide-y divide-border text-sm">{children}</tbody>,
  tr: ({ children }) => <LabelledRow>{children}</LabelledRow>,
  th: ({ children }) => <th className="px-4 py-3 font-semibold">{children}</th>,
  td: ({ children, ...props }) => (
    <td
      data-label={(props as { "data-label"?: string })["data-label"]}
      className="px-4 py-3 text-muted-foreground"
    >
      {children}
    </td>
  ),
  blockquote: ({ children }) => (
    <blockquote className="rounded-r-md border-l-2 border-primary bg-surface-2 px-5 py-4 text-muted-foreground">
      {children}
    </blockquote>
  ),
  // A demo video is written as an image: `![title](https://youtu.be/<id>)`. Without an id it is a
  // placeholder for a video that is not uploaded yet. Everything here sits inside a <p>.
  img: ({ src, alt }) => {
    const video = /^https:\/\/youtu\.be\/([\w-]*)$/.exec(src || "");
    if (!video) {
      return <img src={src} alt={alt} className="rounded-lg border border-border" />;
    }
    if (!video[1]) {
      return (
        <span className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-surface-2 px-6 text-center">
          <span className="font-medium text-foreground">{alt}</span>
          <span className="text-sm font-medium">Video coming soon</span>
        </span>
      );
    }
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video[1]}`}
        title={alt}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="block aspect-video w-full rounded-lg border border-border"
      />
    );
  },
  a: ({ href, children }) => {
    let resolvedHref = href || "";
    if (resolvedHref.endsWith(".md") && !resolvedHref.startsWith("http")) {
      resolvedHref = `/docs/${resolvedHref.replace("./", "").replace(".md", "")}`;
    }
    return (
      <a
        href={resolvedHref}
        className="text-foreground underline decoration-clay/40 underline-offset-4 transition-colors hover:decoration-clay-light"
      >
        {children}
      </a>
    );
  },
};
