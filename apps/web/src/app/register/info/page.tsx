"use client";

import { toast } from "sonner";
import { z } from "zod";
import { formToastSuccess } from "../toast";
import InfoForm, { formSchema } from "./form";
import { useState } from "react";

function RegisterInfoPage() {
  const [isPending, setIsPending] = useState(false);
  const [mockData] = useState({
    id: "mock-user-id",
    title: "",
    fullname: "",
    age: 0,
    birth: new Date().toISOString(),
    gender: "",
    religion: "พุทธ",
    blood_group: "A",
    graduation: "มัธยมศึกษาปีที่ 4",
    school: "",
    course: "วิทย์-คณิต",
    telephone: "",
    email: "hannoi@comcamp.io",
    medical_coverage: "",
    chronic_disease: "",
    self_medicine: "",
    drug_allergic: "",
    food_allergic: "",
    prefer_food: "ปกติ",
    address: "",
    home_phone_tel: "",
    comcamp_attendance: false,
    everyday_attendance: false,
    has_laptop: false,
    travel: "",
    parent_fullname: "",
    parent_relation: "มารดา",
    parent_phone: "",
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsPending(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsPending(false);
    formToastSuccess();
  };

  return (
    <InfoForm
      data={{
        title: mockData.title,
        fullname: mockData.fullname,
        age: mockData.age,
        birth: mockData.birth
          ? new Date(
              Date.UTC(
                new Date(mockData.birth).getFullYear(),
                new Date(mockData.birth).getMonth(),
                new Date(mockData.birth).getDate(),
                0,
                0,
                0,
              ),
            )
          : new Date(),
        gender: mockData.gender,
        religion: mockData.religion,
        blood_group: mockData.blood_group,
        graduation: mockData.graduation,
        school: mockData.school,
        course: mockData.course,
        telephone: mockData.telephone,
        email: mockData.email,
        medical_coverage: mockData.medical_coverage,
        chronic_disease: mockData.chronic_disease,
        self_medicine: mockData.self_medicine,
        drug_allergic: mockData.drug_allergic,
        food_allergic: mockData.food_allergic,
        prefer_food: mockData.prefer_food,
        address: mockData.address,
        home_phone_tel: mockData.home_phone_tel,
        comcamp_attendance: mockData.comcamp_attendance,
        everyday_attendance: mockData.everyday_attendance,
        has_laptop: mockData.has_laptop,
        travel: mockData.travel,
        parent_fullname: mockData.parent_fullname,
        parent_relation: mockData.parent_relation,
        parent_phone: mockData.parent_phone,
      }}
      onSubmit={onSubmit}
      isPending={isPending}
      hasSubmit={false}
    />
  );
}
export default RegisterInfoPage;
