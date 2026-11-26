"use client";

import { usePathname } from "next/navigation";
import { useAgeMode } from "@/lib/age-mode";
import { useStored, writeJSON } from "@/lib/local-store";
import { GatedLink } from "./parent-gate";

/** Slim "this is a test version" strip with a link to the feedback page. Dismissible. */
export function TesterBanner() {
  const pathname = usePathname();
  const { ageMode } = useAgeMode();
  const hidden = useStored<boolean>("nvc.testerBannerHidden", false);
  if (hidden || pathname === "/feedback") return null;

  return (
    <div className="border-b border-line bg-accent-soft">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-1.5 text-sm">
        <p>
          <span aria-hidden>🧪 </span>
          {ageMode === "kid" ? "This is a test version." : "Test version. "}
          {ageMode !== "kid" && (
            <GatedLink href="/feedback" className="font-bold text-accent underline underline-offset-2">
              Tell us what you think
            </GatedLink>
          )}
        </p>
        <button
          type="button"
          onClick={() => writeJSON("nvc.testerBannerHidden", true)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface"
          aria-label="Hide test version message"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
