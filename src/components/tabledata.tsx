"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

type CommunityRow = {
  id: number;
  name: string;
  location?: string | null;
  district?: string | null;
  province?: string | null;
};

export default function Community() {
  const [communityData, setCommunityData] = useState<CommunityRow[]>([]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const result = await axios.get<CommunityRow[]>(
          "http://localhost:3000/api/community"
        );
        if (!cancelled) setCommunityData(result.data);
      } catch (err) {
        console.error("something Wrong", err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/api/community/${id}`);
      setCommunityData((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("delete failed", err);
    }
  };

  return (
    <table className="table-auto">
      <thead className="text-sm text-gray-700 uppercase bg-gray-50">
        <tr className="text-black">
          <th className="py-3 px-6">#</th>
          <th className="py-3 px-6">Name</th>
          <th className="py-3 px-6">Location</th>
          <th className="py-3 px-6">District</th>
          <th className="py-3 px-6">Province</th>
          <th className="py-3 px-6 text-center">Actions</th>
        </tr>
      </thead>

      <tbody>
        {communityData.map((rs, index) => (
          <tr key={rs.id} className="bg-white border-b text-black">
            <td className="py-3 px-6">{index + 1}</td>
            <td className="py-3 px-6">{rs.name}</td>
            <td className="py-3 px-6">{rs.location ?? "-"}</td>
            <td className="py-3 px-6">{rs.district ?? "-"}</td>
            <td className="py-3 px-6">{rs.province ?? "-"}</td>
            <td className="flex justify-center gap-1 py-3">
              <Link href={`/community/view/${rs.id}`} className="btn btn-info">
                View
              </Link>
              <Link href={`/community/edit/${rs.id}`} className="btn btn-primary">
                Edit
              </Link>
              <button
                onClick={() => handleDelete(rs.id)}
                className="btn btn-secondary"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
