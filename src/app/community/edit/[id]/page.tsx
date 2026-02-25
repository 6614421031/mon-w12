"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";

type CommunityField = {
  name: string;
  location: string;
  district: string;
  province: string;
};

export default function EditCommunityPage() {
  const router = useRouter();
  const params = useParams();

  const rawId = (params as { id?: string | string[] }).id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  const [communityField, setCommunityField] = useState<CommunityField>({
    name: "",
    location: "",
    district: "",
    province: "",
  });

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    (async () => {
      try {
        const result = await axios.get<CommunityField>(
          `http://localhost:3000/api/community/${id}`
        );
        if (!cancelled) setCommunityField(result.data);
      } catch (err) {
        console.error("Something Wrong", err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const changeCommunityFieldHandler = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setCommunityField((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmitChange = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!id) return;

    try {
      await axios.put(
        `http://localhost:3000/api/community/${id}`,
        communityField
      );
      router.push("/"); // หรือ window.location.href = "/"
    } catch (err) {
      console.error("Something Wrong", err);
    }
  };

  if (!id) return <div className="max-w-md mx-auto mt-5">Missing id</div>;

  return (
    <div className="max-w-md mx-auto mt-5">
      <h1 className="text-2xl text-center mb-2">Edit Form</h1>

      <form onSubmit={onSubmitChange}>
        <div className="mb-3 mt-3">
          <label className="block text-sm font-medium text-gray-900">ID:</label>
          <input
            type="text"
            id="id"
            name="id"
            value={id}
            disabled
            className="input input-bordered w-full max-w-xs"
          />
        </div>

        <div className="mb-3 mt-3">
          <label className="block text-sm font-medium text-gray-900">
            Full Name:
          </label>
          <input
            type="text"
            className="input input-bordered input-primary w-full max-w-xs"
            placeholder="Enter Your Full Name"
            name="name"
            value={communityField.name}
            onChange={changeCommunityFieldHandler}
          />
        </div>

        <div className="mb-3 mt-3">
          <label className="block text-sm font-medium text-gray-900">
            Location:
          </label>
          <input
            type="text"
            className="input input-bordered input-primary w-full max-w-xs"
            id="location"
            placeholder="Enter location"
            name="location"
            value={communityField.location}
            onChange={changeCommunityFieldHandler}
          />
        </div>

        <div className="mb-3 mt-3">
          <label className="block text-sm font-medium text-gray-900">
            District:
          </label>
          <input
            type="text"
            className="input input-bordered input-primary w-full max-w-xs"
            id="district"
            placeholder="Enter district"
            name="district"
            value={communityField.district}
            onChange={changeCommunityFieldHandler}
          />
        </div>

        <div className="mb-3 mt-3">
          <label className="block text-sm font-medium text-gray-900">
            Province:
          </label>
          <input
            type="text"
            className="input input-bordered input-primary w-full max-w-xs"
            id="province"
            placeholder="Enter province"
            name="province"
            value={communityField.province}
            onChange={changeCommunityFieldHandler}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Update
        </button>
      </form>
    </div>
  );
}
