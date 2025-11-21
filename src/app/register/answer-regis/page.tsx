"use client";

import AnswerRegis, { formSchema } from "@/app/register/answer-regis/form";
import FormCard from "@/app/register/form-card";
import { formToastSuccess } from "@/app/register/toast";
import { z } from "zod";
import { useState } from "react";

function RegisterInfoPage() {
  const [isPending, setIsPending] = useState(false);
  const [mockData] = useState({
    id: "mock-answer-id",
    answer1: "",
    answer2: "",
    answer3: "",
    answer4: "",
    answer5: "",
    answer6_1: "",
    answer6_2: "",
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsPending(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsPending(false);
    formToastSuccess();
  };

  return (
    <FormCard title="ปริศนาปัญญาชน">
      <AnswerRegis
        data={{
          answer1: mockData.answer1,
          answer2: mockData.answer2,
          answer3: mockData.answer3,
          answer4: mockData.answer4,
          answer5: mockData.answer5,
          answer6_1: mockData.answer6_1,
          answer6_2: mockData.answer6_2,
        }}
        onSubmit={onSubmit}
        isPending={isPending}
        hasSubmit={false}
      />
    </FormCard>
  );
}
export default RegisterInfoPage;
