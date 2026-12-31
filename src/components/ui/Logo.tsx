import { site } from "@/config/site";
import { markPaths } from "./mark";

export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {markPaths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <Mark />
      <span>{site.name}</span>
    </span>
  );
}
