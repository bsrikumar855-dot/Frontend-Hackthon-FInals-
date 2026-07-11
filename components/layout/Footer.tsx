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
              <span className="text-[18px] font-bold text-ongoing select-none">விடியல்</span>
              <span className="text-[10px] font-bold text-muted uppercase tracking-[0.15em] select-none">Vidiyal</span>
            </div>
            <Text variant="caption" muted className="text-center md:text-left">
              India's direct disaster response and verified NGO alliance platform.
            </Text>
          </div>
          
          <div className="flex flex-col items-center gap-1 md:items-end text-center md:text-right">
            <Text variant="caption" muted>
              &copy; {new Date().getFullYear()} Vidiyal. All donations qualify for 80G tax benefits.
            </Text>
            <Text variant="caption" muted className="text-[11px]">
              NGO partners possess valid FCRA permits and Section 12A/80G registrations.
            </Text>
          </div>
        </div>
      </Container>
    </footer>
  );
}
