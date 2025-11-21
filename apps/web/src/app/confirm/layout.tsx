"use client";

import AnimatedGradientBackground from "@/components/animation/animated-gradient-background";
import LogoutBtn from "@/components/auth/logout-btn";
import PolicyConsent from "@/components/card/policy-consent";
import Navbar from "@/components/navigate/navbar";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ConfirmLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="max-w-screen relative w-full overflow-hidden bg-[var(--color-charcoal)] text-white">
      <AnimatedGradientBackground
        gradientColors={[
          "#0D0D0D",
          "var(--color-charcoal-1)",
          "var(--color-charcoal-1)",
          "var(--color-vermilion-1)",
          "var(--color-dimgray)",
          "var(--color-charcoal-special)",
          "var(--color-vermilion-special)",
        ]}
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-start px-4 text-center">
        <PolicyConsent />
        <Navbar items={[]} extra={<LogoutBtn />} hideBanner />
        <div className="font-prompt flex min-h-screen w-full flex-col justify-center gap-2 px-0 py-10 sm:px-4">
          <Link href="..">
            <Button className="w-fit" variant="ghost">
              <ChevronLeft /> <p className="text-sm">กลับไปหน้าหลัก</p>
            </Button>
          </Link>
          <div className="flex min-h-[80vh] justify-center">{children}</div>
        </div>
      </div>
    </div>
  );
}
