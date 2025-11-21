"use client";

import FilesForm, { formSchema } from "@/app/register/files/form";
import Wrapper from "@/app/register/files/wrapper";
import FormCard from "@/app/register/form-card";
import { formToastSuccess } from "@/app/register/toast";
import { z } from "zod";
import { useState } from "react";

function RegisterInfoPage() {
  const [isPending, setIsPending] = useState(false);
  const [mockData] = useState(null);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsPending(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsPending(false);
    formToastSuccess();
  };

  return (
    <FormCard title="ไฟล์ที่ต้องอัปโหลด">
      <FilesForm
        data={{
          face_photo: [],
          thai_nationalid_copy: [],
          parent_permission: [],
          p1: [],
          p7: [],
        }}
        onSubmit={onSubmit}
        isPending={isPending}
        hasSubmit={false}
      />
    </FormCard>
  );
}
export default RegisterInfoPage;
