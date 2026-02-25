"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

type TagField = {
  tag_name: string;
};

export default function CreateTagPage() {
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [tagField, setTagField] = useState<TagField>({
    tag_name: "",
  });

  const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTagField({
      tag_name: e.target.value,
    });
  };

  const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    try {
      setIsSubmitting(true);

      await axios.post("http://localhost:3000/api/tag", tagField);

      router.replace("/"); // กลับหน้าหลัก
    } catch (err) {
      console.error("Create Tag failed", err);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-5">
      <h1 className="text-2xl text-center mb-2">Add Tag</h1>

      <form onSubmit={submitHandler}>
        <input
          name="tag_name"
          placeholder="Tag Name"
          className="input input-bordered w-full mb-3"
          value={tagField.tag_name}
          onChange={changeHandler}
          required
        />

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Create Tag"}
        </button>
      </form>
    </div>
  );
}
