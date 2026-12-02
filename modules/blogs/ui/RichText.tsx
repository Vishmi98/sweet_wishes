import Link from "next/link";
import type { ReactNode } from "react";

import { RICH_TEXT_PATTERN } from "@/lib/blogs";

const linkClass =
  "text-rose-dark underline decoration-[#e3b9b9] underline-offset-[3px] transition-colors hover:text-ink";

/** Blog text with [link text](/path) turned into links and **text** into bold. */
export default function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let position = 0;

  for (const match of text.matchAll(RICH_TEXT_PATTERN)) {
    const [whole, linkText, href, bold] = match;
    const index = match.index ?? 0;
    parts.push(text.slice(position, index));

    if (bold !== undefined) {
      parts.push(
        <strong className="font-semibold text-ink" key={index}>
          {bold}
        </strong>,
      );
    } else if (href.startsWith("/")) {
      parts.push(
        <Link className={linkClass} href={href} key={index}>
          {linkText}
        </Link>,
      );
    } else {
      parts.push(
        <a className={linkClass} href={href} key={index} target="_blank" rel="noopener noreferrer">
          {linkText}
        </a>,
      );
    }

    position = index + whole.length;
  }

  parts.push(text.slice(position));
  return <>{parts}</>;
}
