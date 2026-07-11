import * as React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Container } from "../ui/Container";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/70 bg-surface/86 shadow-[0_1px_0_rgba(24,24,27,0.04)] backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex flex-col items-start leading-none rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2">
            <span className="text-[22px] font-bold tracking-wide text-ongoing select-none">
              &#2997;&#3007;&#2975;&#3007;&#2991;&#2994;&#3021;
            </span>
            <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted select-none">
              Vidiyal
            </span>
          </Link>

          <div className="hidden items-center gap-2 rounded-full border border-trust/15 bg-trust/10 px-3 py-1 text-xs font-semibold text-trust sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Verified NGO network
          </div>
        </div>
      </Container>
    </header>
  );
}
