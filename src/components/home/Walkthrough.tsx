"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ShotStack, shotNames } from "@/components/proposal/Shots";
import { StageFrame } from "@/components/ui/StageFrame";

const STEP = 3000;

export function Walkthrough() {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    if (step < 0) return;
    const t = setTimeout(() => setStep(step + 1 < shotNames.length ? step + 1 : -1), STEP);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <section className="walk">
      <header className="split-head">
        <h2>
          <span>See a whole proposal,</span> <span>first page to signed.</span>
        </h2>
      </header>
      <StageFrame>
        <div className="walk-media">
          {step >= 0 && <ShotStack active={step} />}
          <button
            type="button"
            className={step >= 0 ? "is-playing" : ""}
            onClick={() => setStep(step >= 0 ? -1 : 0)}
            aria-label={step >= 0 ? "Stop the walkthrough" : undefined}
          >
            {step < 0 && (
              <>
                <Image
                  src="/images/walkthrough.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1300px) 95vw, 1248px"
                />
                <span className="walk-ui">
                  <i>
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M7 4v16l13-8z" />
                    </svg>
                  </i>
                  <span>Watch the walkthrough · 0:{(shotNames.length * STEP) / 1000}</span>
                </span>
              </>
            )}
          </button>
        </div>
      </StageFrame>
    </section>
  );
}
