/* Kiteframe mark: a kite split into four panes by its cross spars. Drawn on a 100 x 100 grid. */
export const MARK_D =
  "M46 5.4V34H12.7Z M54 5.4V34H87.3Z M10.8 42H46V92.3Z M89.2 42H54V92.3Z";

export function Mark({ className, pad = 0, title }: { className?: string; pad?: number; title?: string }) {
  const v = `${-pad} ${-pad} ${100 + pad * 2} ${100 + pad * 2}`;
  return (
    <svg className={className} viewBox={v} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title ? <title>{title}</title> : null}
      <path d={MARK_D} pathLength={1} />
    </svg>
  );
}
