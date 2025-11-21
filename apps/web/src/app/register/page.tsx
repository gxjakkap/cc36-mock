"use client";

import { Tilt } from "@/components/card/tilt-card";
import SubmitAnswerBtn from "@/components/register/submit-answer-btn";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TextScramble } from "@/components/ui/text-scramble";
import { calculateTimeLeft } from "@/libs/date";
import { Mail } from "lucide-react";
import Image from "next/image";
import Status from "./status";

const mockData = {
  fullname: "ห่านน้อย คอยรัก",
  email: "hannoi@comcamp.io",
  info_done: true,
  regis_done: true,
  academic_done: true,
  files_done: true,
  has_submit_answer: false,
};

const mockFilesData = {
  face_photo: {
    url: "/static/image/placeholder/main-char.png",
  },
};

function RegisterPage() {
  return (
    <Card className="grid gap-6">
      <div className="grid h-full grid-cols-1 gap-16 lg:grid-cols-[320px_1fr]">
        <Tilt isRevese rotationFactor={5}>
          <div className="relative mx-auto size-60 flex-shrink-0 overflow-hidden rounded-full border-[10px] border-white">
            <Image
              src={
                mockFilesData?.face_photo.url
                  ? mockFilesData.face_photo.url
                  : "/static/image/placeholder/main-char.png"
              }
              alt="Profile"
              className="object-cover"
              fill
              priority
            />
          </div>
        </Tilt>

        <div className="flex h-full flex-col justify-start">
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between">
              <p className="text-[1rem] sm:text-[1.25rem]">ข้อมูลส่วนบุคคล</p>
              <TextScramble trigger className="text-[1rem] sm:text-[1.25rem]">
                {(() => {
                  const { isLate, daysLeft, hoursLeft } = calculateTimeLeft(
                    new Date("2025-03-13T23:59:59+07:00"),
                  );

                  if (isLate) return "หมดเขตรับสมัครแล้ว";

                  return daysLeft > 0
                    ? `เหลือเวลาอีก ${daysLeft} วัน`
                    : `เหลือเวลาอีก ${hoursLeft} ชั่วโมง`;
                })()}
              </TextScramble>
            </div>
            <Separator />
          </div>
          <div className="flex h-full flex-col justify-center p-5">
            <p className="font-bold leading-normal text-white lg:text-[3rem]">
              {!mockData.fullname ? "[REDACTED]" : mockData.fullname}
            </p>
            <p className="text-vermilion flex items-center text-[1.25rem] md:text-2xl">
              <Mail className="mr-4 hidden h-6 w-6 sm:block" />
              {mockData.email}
            </p>
          </div>
        </div>
      </div>

      <Status {...mockData} />

      <div className="font-noto-sans-thai-looped flex justify-center">
        {mockData.info_done &&
          mockData.regis_done &&
          mockData.academic_done &&
          mockData.files_done &&
          !mockData.has_submit_answer && <SubmitAnswerBtn />}
      </div>
    </Card>
  );
}
export default RegisterPage;