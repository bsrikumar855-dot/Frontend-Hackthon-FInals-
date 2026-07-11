import * as React from "react";
import { Container } from "../ui/Container";
import { Text } from "../ui/Text";

export function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200/80 bg-white py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:gap-4">
          <div className="flex flex-col items-center gap-1.5 md:items-start">
            <div className="flex items-center gap-2">
              <span className="text-[18px] font-bold text-ongoing select-none">&#2997;&#3007;&#2975;&#3007;&#2991;&#2994;&#3021;</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted select-none">Vidiyal</span>
            </div>
            <Text variant="caption" muted className="text-center md:text-left">
              A calm path from emergency response to verified impact.
            </Text>
          </div>

          <div className="flex flex-col items-center gap-1 text-center md:items-end md:text-right">
            <Text variant="caption" muted>
              &copy; {new Date().getFullYear()} Vidiyal. Built for transparent emergency giving.
            </Text>
            <Text variant="caption" muted className="text-[11px]">
              Mock 80G/FCRA trust signals shown for hackathon demonstration.
            </Text>
          </div>
        </div>
      </Container>
    </footer>
  );
}
