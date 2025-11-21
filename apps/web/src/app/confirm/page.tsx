"use client";

import Candidate from "@/app/confirm/_components/candidate";
import Ineligible from "@/app/confirm/_components/ineligible";
import Reserved from "@/app/confirm/_components/reserved";
import { InView } from "@/components/animation/in-view";
import { useSearchParams } from "next/navigation";

function ConfirmPage() {
  const searchParams = useSearchParams()
  const status = searchParams.get("status")

  if (status && status == "ineligible") {
    return (
      <InView>
        <Ineligible />
      </InView>
    );
  }

  if (status && status == "reserved") {
    return (
      <InView>
        <Reserved />
      </InView>
    );
  }

  return (
    <InView>
      <Candidate />
    </InView>
  );
}
export default ConfirmPage;
