import { cafeById, hoursLines } from "@/lib/site";

/** A café's opening hours, one line per period. The hours themselves live in src/lib/site.ts. */
export function CafeHours({ id, className }: { id: string; className?: string }) {
  return (
    <p className={className}>
      {hoursLines(cafeById(id)).map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </p>
  );
}
