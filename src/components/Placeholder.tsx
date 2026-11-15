// Visible placeholder for images that have not been supplied yet.
// Replace with <Image> once real assets exist in /public.
export function ImagePlaceholder({
  label,
  className = "",
  ratio = "aspect-[4/5]",
}: {
  label: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label} (image placeholder)`}
      className={`${ratio} flex w-full items-end bg-surface p-4 ${className}`}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-grey">
        {label}
      </span>
    </div>
  );
}
