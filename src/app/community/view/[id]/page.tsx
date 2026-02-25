"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";

type Community = {
  id: number;
  name: string;
  location?: string | null;
  district?: string | null;
  province?: string | null;
};

export default function ViewCommunityPage() {
  const params = useParams();

  const rawId = (params as { id?: string | string[] }).id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  const [communityData, setCommunity] = useState<Community | null>(null);

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    (async () => {
      try {
        const result = await axios.get<Community>(
          `http://127.0.0.1:3000/api/community/${id}`
        );
        if (!cancelled) setCommunity(result.data);
      } catch (err) {
        console.error("Something Wrong", err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (!id) return <div className="max-w-2xl mx-auto mt-5">Missing id</div>;
  if (!communityData)
    return <div className="max-w-2xl mx-auto mt-5">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto mt-5">
      <h1 className="text-2xl text-center mb-2">View Community</h1>

      <table className="table table-zebra">
        <thead className="text-sm text-gray-700 uppercase bg-gray-50">
          <tr>
            <th>S No.</th>
            <th>Name</th>
            <th>Location</th>
            <th>District</th>
            <th>Province</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>{communityData.id}</td>
            <td>{communityData.name}</td>
            <td>{communityData.location ?? "-"}</td>
            <td>{communityData.district ?? "-"}</td>
            <td>{communityData.province ?? "-"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
