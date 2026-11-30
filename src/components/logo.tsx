import Image from "next/image";
import Link from "next/link";

/** Move UI wordmark with the chrome "M." mark. Hover or keyboard focus kicks the mark forward. */
export function Logo() {
  return (
    <Link href="/" className="ml-bar__mark ml-logo" aria-label="Move UI home">
      <Image
        src="/brand/move-mark-chrome.png"
        alt=""
        width={227}
        height={120}
        priority
        className="ml-logo__mark"
        style={{ height: 18, width: "auto" }}
      />
      <span aria-hidden="true">
        MOVE <span className="ml-logo__dev">UI</span>
      </span>
    </Link>
  );
}
