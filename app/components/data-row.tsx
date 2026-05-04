export function DataList({ children }: { children: React.ReactNode }) {
  return <section className="flex flex-col">{children}</section>;
}

export function DataRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-sage last:border-b-0">
      <span className="font-sora text-xs leading-[15px] font-bold text-olive">
        {label}
      </span>
      <span className="font-sora text-xs leading-[15px] font-normal text-olive text-right">
        {value}
      </span>
    </div>
  );
}
