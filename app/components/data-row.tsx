import React from "react";

/**
 * A vertical container for grouping multiple DataRow entries.
 */
export function DataList({ children }: { children: React.ReactNode }) {
  return <section className="flex flex-col">{children}</section>;
}

/**
 * Renders a single metadata row with a bold label on the left 
 * and a normal-weight value on the right.
 * 
 * Aligned with Phase 3 of DESIGN.md: Data List Rows.
 */
export function DataRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-sage last:border-b-0">
      <span className="text-xs leading-3.75 font-bold text-olive">
        {label}
      </span>
      <span className="text-xs leading-3.75 font-normal text-olive text-right">
        {value}
      </span>
    </div>
  );
}
