// Clearly-labeled placeholder block so nothing ships looking finished when it isn't.
import type { CSSProperties } from "react";

export function Placeholder({
  label,
  className = "",
  style,
  children,
}: {
  label: string;
  className?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div className={`placeholder-block ${className}`} style={style} role="img" aria-label={`Placeholder: ${label}`}>
      <span>
        Placeholder — {label}
        {children ? <span className="block mt-1 normal-case tracking-normal opacity-80">{children}</span> : null}
      </span>
    </div>
  );
}
