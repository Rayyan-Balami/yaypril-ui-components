"use client";

import { mergeProps } from "@ui-sdk/react/primitive";
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type { BundledLanguage, SpecialLanguage, ThemedToken } from "shiki";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/ui/utils";
import { codeBeside, focusWhenScrolling } from "./dom";
import {
  type CodeBlockLineVariant,
  codeBlockActionsClass,
  codeBlockClass,
  codeBlockContentVariants,
  codeBlockFooterClass,
  codeBlockHeaderClass,
  codeBlockTitleClass,
} from "./variants";

/** What the parts of a block share. */
const BlockContext = createContext<{
  contentId: string;
  expanded: boolean;
  /** The collapsed code is all showing, so it needs no button. */
  fits: boolean;
  setExpanded: (expanded: boolean) => void;
  setFits: (fits: boolean) => void;
}>({
  contentId: "",
  expanded: false,
  fits: false,
  setExpanded: () => {},
  setFits: () => {},
});

/** A block of code. */
function CodeBlock({
  variant = "default",
  size = "default",
  defaultExpanded = false,
  onExpandedChange,
  className,
  ...props
}: ComponentProps<"div"> & {
  /** "destructive" marks a failed command or wrong code. Defaults to "default". */
  variant?: "default" | "destructive";
  /** "sm" has tighter padding and smaller code. Defaults to "default". */
  size?: "default" | "sm";
  /** Starts a `collapsible` block open. */
  defaultExpanded?: boolean;
  /** Called when Expand or Collapse is pressed. */
  onExpandedChange?: (expanded: boolean) => void;
}) {
  const contentId = useId();
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [fits, setFits] = useState(false);
  return (
    <BlockContext
      value={{
        contentId,
        expanded,
        fits,
        setFits,
        setExpanded: (next) => {
          setExpanded(next);
          onExpandedChange?.(next);
        },
      }}
    >
      <div
        data-slot="code-block"
        data-variant={variant}
        data-size={size}
        data-expanded={expanded ? "" : undefined}
        className={cn(codeBlockClass, className)}
        {...props}
      />
    </BlockContext>
  );
}

/** The row over the code. */
function CodeBlockHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-header"
      className={cn(codeBlockHeaderClass, className)}
      {...props}
    />
  );
}

/** A file name or a short label. */
function CodeBlockTitle({
  icon,
  className,
  children,
  ...props
}: ComponentProps<"div"> & {
  /** Goes before the text, such as an `Icon`. */
  icon?: ReactNode;
}) {
  return (
    <div
      data-slot="code-block-title"
      className={cn(codeBlockTitleClass, className)}
      {...props}
    >
      {icon}
      <span className="truncate">{children}</span>
    </div>
  );
}

/** The buttons: at the end of a header, or over the code without one. */
function CodeBlockActions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-actions"
      className={cn(codeBlockActionsClass, className)}
      {...props}
    />
  );
}

/** Copies the code beside it, or its `value`. */
function CodeBlockCopyButton({
  value,
  label = "Copy code",
  variant = "ghost-strong",
  ...props
}: Omit<ComponentProps<typeof CopyButton>, "value"> & {
  /** The text to copy. Defaults to the code beside the button. */
  value?: string;
}) {
  const button = useRef<HTMLButtonElement>(null);
  return (
    <CopyButton
      {...mergeProps({ ref: button }, props)}
      value={
        value ?? (() => (button.current ? codeBeside(button.current) : ""))
      }
      label={label}
      variant={variant}
    />
  );
}

/** The colours of the code, line by line. There are none until the highlighter has loaded. */
function useTokens(code: string, lang: string) {
  const [found, setFound] = useState<{ key: string; lines: ThemedToken[][] }>();
  const key = `${lang} ${code}`;
  useEffect(() => {
    let current = true;
    import("shiki")
      .then(({ codeToTokens }) =>
        codeToTokens(code, {
          lang: lang as BundledLanguage,
          themes: { light: "github-light", dark: "github-dark" },
        }),
      )
      // A language it does not know stays plain.
      .then(
        ({ tokens }) => current && setFound({ key, lines: tokens }),
        () => {},
      );
    return () => {
      current = false;
    };
  }, [key, code, lang]);
  return found?.key === key ? found.lines : undefined;
}

/** `code` in its colours, a line each. */
function Highlighted({
  code,
  lang,
  variantOf,
}: {
  code: string;
  lang: string;
  variantOf: (line: number) => CodeBlockLineVariant;
}) {
  const tokens = useTokens(code, lang);
  const lines = useMemo(() => code.split("\n"), [code]);
  return lines.map((line, i) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: a line is its number
    <CodeBlockLine key={i} variant={variantOf(i + 1)}>
      {tokens?.[i]?.map((token) => (
        <span key={token.offset} style={token.htmlStyle}>
          {token.content}
        </span>
      )) ?? line}
      {i < lines.length - 1 && "\n"}
    </CodeBlockLine>
  ));
}

/** The code. It scrolls, so a `max-h-*` class caps it, and it takes focus while it overflows. */
function CodeBlockContent({
  code,
  lang = "tsx",
  lineNumbers = false,
  startLine = 1,
  wrap = false,
  highlight = [],
  added = [],
  removed = [],
  collapsible = false,
  className,
  style,
  children,
  ...props
}: ComponentProps<"div"> & {
  /** The source to highlight. Leave it out to write `CodeBlockLine` parts yourself. */
  code?: string;
  /** Highlighting language. Defaults to "tsx". */
  lang?: BundledLanguage | SpecialLanguage;
  /** Numbers each line. */
  lineNumbers?: boolean;
  /** The number of the first line. Defaults to 1. */
  startLine?: number;
  /** Wraps long lines instead of scrolling sideways. */
  wrap?: boolean;
  /** Lines of `code` to highlight, counting from 1. */
  highlight?: number[];
  /** Lines of `code` marked as added. */
  added?: number[];
  /** Lines of `code` marked as removed. */
  removed?: number[];
  /** Caps the height until a `CodeBlockExpand` in the footer opens it. */
  collapsible?: boolean;
}) {
  const { contentId, expanded, setFits } = useContext(BlockContext);
  const content = useRef<HTMLDivElement>(null);
  useEffect(
    () => (content.current ? focusWhenScrolling(content.current) : undefined),
    [],
  );
  useEffect(() => {
    const element = content.current;
    if (!collapsible || expanded || !element) return;
    element.scrollTop = 0;
    // It has no height yet inside a closed tab or <details>.
    const fit = new ResizeObserver(() =>
      setFits(
        element.clientHeight > 0 &&
          element.scrollHeight <= element.clientHeight + 1,
      ),
    );
    fit.observe(element);
    return () => fit.disconnect();
  }, [collapsible, expanded, setFits]);

  return (
    <div
      data-slot="code-block-content"
      data-collapsible={collapsible ? "" : undefined}
      data-wrap={wrap ? "" : undefined}
      dir="ltr"
      id={collapsible ? contentId : undefined}
      style={
        lineNumbers
          ? ({ "--code-line": startLine - 1, ...style } as CSSProperties)
          : style
      }
      className={cn(
        codeBlockContentVariants({ lineNumbers, collapsible }),
        className,
      )}
      {...mergeProps({ ref: content }, props)}
    >
      <pre
        className={
          code === undefined
            ? undefined
            : "text-[#24292e] [--shiki-dark:#e1e4e8]"
        }
      >
        <code>
          {code === undefined ? (
            children
          ) : (
            <Highlighted
              code={code.trimEnd()}
              lang={lang}
              variantOf={(line) =>
                (highlight.includes(line) && "highlighted") ||
                (added.includes(line) && "added") ||
                (removed.includes(line) && "removed") ||
                "default"
              }
            />
          )}
        </code>
      </pre>
    </div>
  );
}

/** One line, written by hand in a `CodeBlockContent` without `code`. */
function CodeBlockLine({
  variant = "default",
  ...props
}: ComponentProps<"span"> & {
  /** How the line is marked. Defaults to "default". */
  variant?: CodeBlockLineVariant;
}) {
  return <span data-slot="code-block-line" data-variant={variant} {...props} />;
}

/** The row under the code. It hides when `collapsible` code fits already. */
function CodeBlockFooter({ className, ...props }: ComponentProps<"div">) {
  const { fits } = useContext(BlockContext);
  return (
    <div
      data-slot="code-block-footer"
      hidden={fits}
      className={cn(codeBlockFooterClass, className)}
      {...props}
    />
  );
}

/** Opens and closes a `collapsible` CodeBlockContent. */
function CodeBlockExpand({
  variant = "ghost-strong",
  size = "xs",
  onClick,
  ...props
}: Omit<ComponentProps<typeof Button>, "children">) {
  const { contentId, expanded, setExpanded } = useContext(BlockContext);
  return (
    <Button
      data-slot="code-block-expand"
      {...props}
      variant={variant}
      size={size}
      aria-expanded={expanded}
      aria-controls={contentId}
      onClick={(event, details) => {
        setExpanded(!expanded);
        return onClick?.(event, details);
      }}
    >
      {expanded ? "Collapse" : "Expand"}
    </Button>
  );
}

export {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockExpand,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
};
