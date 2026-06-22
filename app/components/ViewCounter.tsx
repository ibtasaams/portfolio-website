import clsx from "clsx";
import { incrementViewCount } from "../db/actions";

export async function ViewCounter({
  slug,
  increment = true,
  className = "text-xs text-slate-200",
}: {
  slug: string;
  increment?: boolean;
  className?: string;
}) {
  const viewCount = await incrementViewCount(slug);

  return (
    <span className={clsx(className)}>
      {viewCount} {viewCount === 1 ? "read" : "reads"}
    </span>
  );
}
