"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

type TagField = {
  tag_name: string;
};

const CreateTagPage = () => {
  const router = useRouter();

  const [tagField, setTagField] = useState<TagField>({
    tag_name: "",
  });

  const changeTagFieldHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTagField({ tag_name: e.target.value });
  };

  const onSubmitChange = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/api/tag", tagField);
      console.log(response);
      router.replace("/"); // หรือ "/tag" ถ้าท่านทำหน้ารายการ tag แยก
    } catch (err) {
      console.error("Something Wrong", err);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-5">
      <h1 className="text-2xl text-center mb-2">Add New Tag</h1>

      <div>
        <form onSubmit={onSubmitChange}>
          <div className="mb-5">
            <label
              htmlFor="tag_name"
              className="block text-sm font-medium text-gray-900"
            >
              Tag Name
            </label>
            <input
              type="text"
              name="tag_name"
              id="tag_name"
              className="input input-bordered input-primary w-full max-w-xs"
              placeholder="Tag name..."
              value={tagField.tag_name}
              onChange={changeTagFieldHandler}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Add Tag
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTagPage;
