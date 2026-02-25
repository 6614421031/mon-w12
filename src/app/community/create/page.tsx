"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

type CommunityField = {
  name: string;
  location: string;
  district: string;
  province: string;
};

export default function CreateCommunityPage() {
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [communityField, setCommunityField] = useState<CommunityField>({
    name: "",
    location: "",
    district: "",
    province: "",
  });

  const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setCommunityField((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return; // 🔥 กันกดซ้ำ

    try {
      setIsSubmitting(true);

      await axios.post("http://localhost:3000/api/community", communityField);

      router.replace("/"); // 🔥 กลับหน้าหลักทันที (replace จะไม่ย้อนกลับมาหน้านี้)
    } catch (err) {
      console.error("Create failed", err);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-5">
      <h1 className="text-2xl text-center mb-2">Add New Community</h1>

      <form onSubmit={submitHandler}>
        <input
          name="name"
          placeholder="Name"
          className="input input-bordered w-full mb-3"
          value={communityField.name}
          onChange={changeHandler}
          required
        />

        <input
          name="location"
          placeholder="Location"
          className="input input-bordered w-full mb-3"
          value={communityField.location}
          onChange={changeHandler}
        />

        <input
          name="district"
          placeholder="District"
          className="input input-bordered w-full mb-3"
          value={communityField.district}
          onChange={changeHandler}
        />

        <input
          name="province"
          placeholder="Province"
          className="input input-bordered w-full mb-3"
          value={communityField.province}
          onChange={changeHandler}
        />

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Create"}
        </button>
      </form>
    </div>
  );
}
