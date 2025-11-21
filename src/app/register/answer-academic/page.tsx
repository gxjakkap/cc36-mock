"use client";

import AnswerAcademic, {
  formSchema,
} from "@/app/register/answer-academic/form";
import { formToastSuccess } from "@/app/register/toast";
import { z } from "zod";
import FormCard from "../form-card";
import { useState } from "react";

function RegisterInfoPage() {
  const [isPending, setIsPending] = useState(false);
  const [mockData] = useState({
    id: "mock-answer-id",
    chess_notation: "",
    chess_score: 0,
    algo_answer: "",
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsPending(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsPending(false);
    formToastSuccess();
  };

  return (
    <FormCard title="ปริศนาสถาบันวิศวะ">
      <AnswerAcademic
        data={{
          chess_notation: mockData.chess_notation,
          chess_score: mockData.chess_score,
          algo_answer1:
            mockData.algo_answer?.split(
              "\n<-----ALGO-ANSWER-SPLITTER----->\n",
            )[0] || "",
          algo_answer2:
            mockData.algo_answer?.split(
              "\n<-----ALGO-ANSWER-SPLITTER----->\n",
            )[1] || "",
          algo_answer3:
            mockData.algo_answer?.split(
              "\n<-----ALGO-ANSWER-SPLITTER----->\n",
            )[2] || "",
        }}
        onSubmit={onSubmit}
        isPending={isPending}
        hasSubmit={false}
      />
    </FormCard>
  );
}
export default RegisterInfoPage;
