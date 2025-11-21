"use client";

import LogoutBtn from "@/components/auth/logout-btn";
import PolicyConsent from "@/components/card/policy-consent";
import Footer from "@/components/navigate/footer";
import Navbar from "@/components/navigate/navbar";
import { steps } from "./form-stepper";

export default function RegisterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <div className="max-w-screen min-h-screen bg-[#0d0d0d] text-white">
      <PolicyConsent />
      <div className="absolute z-[100]">
        <Navbar
          items={steps.map((step) => ({
            label: step.title,
            href: step.href,
          }))}
          extra={<LogoutBtn />}
          hideBanner
        />
      </div>
      <div className="font-prompt py-30 flex min-h-screen w-full justify-center px-0 pt-10 sm:px-5">
        {children}
      </div>
      <Footer />
    </div>
  );
}
