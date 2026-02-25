"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";

type TagField = {
  tag_name: string;
};

export default function EditTagPage() {
  const router = useRouter();
  const params = useParams();

  const rawId = (params as { id?: string | string[] }).id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  const [tagField, setTagField] = useState<TagField>({
    tag_name: "",
  });

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    (async () => {
      try {
        const result = await axios.get<TagField>(
          `http://localhost:3000/api/tag/${id}`
        );
        if (!cancelled) setTagField(result.data);
      } catch (err) {
        console.error("Something Wrong", err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTagField({ tag_name: e.target.value });
  };

  const onSubmitChange = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!id) return;

    try {
      await axios.put(`http://localhost:3000/api/tag/${id}`, tagField);
      router.replace("/"); // กลับหน้าหลัก (กันย้อนกลับมาหน้า edit)
    } catch (err) {
      console.error("Something Wrong", err);
    }
  };

  if (!id) return <div className="max-w-md mx-auto mt-5">Missing id</div>;

  return (
    <div className="max-w-md mx-auto mt-5">
      <h1 className="text-2xl text-center mb-2">Edit Tag</h1>

      <form onSubmit={onSubmitChange}>
        <div className="mb-3 mt-3">
          <label className="block text-sm font-medium text-gray-900">ID:</label>
          <input
            type="text"
            value={id}
            disabled
            className="input input-bordered w-full max-w-xs"
          />
        </div>

        <div className="mb-3 mt-3">
          <label className="block text-sm font-medium text-gray-900">
            Tag Name:
          </label>
          <input
            type="text"
            name="tag_name"
            className="input input-bordered input-primary w-full max-w-xs"
            placeholder="Enter tag name"
            value={tagField.tag_name}
            onChange={changeHandler}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Update
        </button>
      </form>
    </div>
  );
}
