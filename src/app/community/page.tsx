"use client";

import React, { useState } from "react";
import axios from "axios";

type CommunityField = {
  name: string;
  location: string;
  district: string;
  province: string;
};

const CreateCommunityPage = () => {
  const [communityField, setCommunityField] = useState<CommunityField>({
    name: "",
    location: "",
    district: "",
    province: "",
  });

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
    try {
      const response = await axios.post(
        "http://localhost:3000/api/community",
        communityField
      );
      console.log(response);
      window.location.href = "/";
    } catch (err) {
      console.error("Something Wrong", err);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-5">
      <h1 className="text-2xl text-center mb-2">Add New Community</h1>

      <div>
        <form onSubmit={onSubmitChange}>
          <div className="mb-5">
            <label htmlFor="name" className="block text-sm font-medium text-gray-900">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              className="input input-bordered input-primary w-full max-w-xs"
              placeholder="Community Name..."
              value={communityField.name}
              onChange={changeCommunityFieldHandler}
            />
          </div>

          <div className="mb-5">
            <label htmlFor="location" className="block text-sm font-medium text-gray-900">
              Location
            </label>
            <input
              type="text"
              name="location"
              id="location"
              className="input input-bordered input-primary w-full max-w-xs"
              placeholder="Location"
              value={communityField.location}
              onChange={changeCommunityFieldHandler}
            />
          </div>

          <div className="mb-5">
            <label htmlFor="district" className="block text-sm font-medium text-gray-900">
              District
            </label>
            <input
              type="text"
              name="district"
              id="district"
              className="input input-bordered input-primary w-full max-w-xs"
              placeholder="District..."
              value={communityField.district}
              onChange={changeCommunityFieldHandler}
            />
          </div>

          <div className="mb-5">
            <label htmlFor="province" className="block text-sm font-medium text-gray-900">
              Province
            </label>
            <input
              type="text"
              name="province"
              id="province"
              className="input input-bordered input-primary w-full max-w-xs"
              placeholder="Province..."
              value={communityField.province}
              onChange={changeCommunityFieldHandler}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Add User
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCommunityPage;
