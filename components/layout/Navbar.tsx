import * as React from "react";
import { Container } from "../ui/Container";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/85 bg-surface/80 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Tamil Wordmark & English tag */}
            <div className="flex flex-col items-start leading-none">
              <span className="text-[22px] font-bold text-ongoing tracking-wide select-none">
                விடியல்
              </span>
              <span className="text-[10px] font-bold text-muted uppercase tracking-[0.18em] mt-0.5 select-none">
                Vidiyal
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Trust Signal / Portal Indicator */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-trust/10 text-trust rounded-full text-xs font-semibold border border-trust/15">
              <span className="w-1.5 h-1.5 rounded-full bg-trust"></span>
              Verified NGO Partner Portal
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
