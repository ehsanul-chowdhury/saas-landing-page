"use client";
import { useState } from "react";
import { ShotStack, shotNames } from "@/components/proposal/Shots";
import { StageFrame } from "@/components/ui/StageFrame";
import { Tabs } from "@/components/ui/Tabs";
import { useAutoplay } from "@/components/ui/useAutoplay";

export function Showcase() {
  const [active, setActive] = useState(0);
  const autoplay = useAutoplay();
  return (
    <section className="showcase" id="examples" aria-label="Sample proposal" {...autoplay.area}>
      <StageFrame className="showcase-mat" bias={0.66} wide>
        <Tabs
          labels={shotNames}
          active={active}
          onSelect={setActive}
          autoplay={autoplay}
          seconds={4}
          label="Proposal pages"
          nextLabel="Next proposal page"
        />
        <ShotStack active={active} />
      </StageFrame>
    </section>
  );
}
