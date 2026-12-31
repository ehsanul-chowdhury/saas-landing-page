import type { ReactNode } from "react";
import { DitherField } from "@/components/effects/DitherField";

export function StageMarks() {
  return (
    <span className="stage-marks" aria-hidden="true">
      <i className="stage-line stage-top" />
      <i className="stage-line stage-bottom" />
      <i className="stage-node n-tl" />
      <i className="stage-node n-tr" />
      <i className="stage-node n-bl" />
      <i className="stage-node n-br" />
    </span>
  );
}

export function StageFrame({
  children,
  className = "",
  bias,
  wide,
}: {
  children: ReactNode;
  className?: string;
  bias?: number;
  wide?: boolean;
}) {
  return (
    <div className="stage-frame">
      <StageMarks />
      <div className={`stage-mat ${className}`}>
        <DitherField bias={bias} wide={wide} />
        {children}
      </div>
    </div>
  );
}
