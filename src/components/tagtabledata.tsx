"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

type Tag = {
  id: number;
  tag_name: string;
};

export default function TagTableData() {
  const [tagData, setTagData] = useState<Tag[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        // ✅ relative URL
        const result = await axios.get<Tag[]>("/api/tag");
        if (!cancelled) setTagData(result.data);
      } catch (err) {
        if (!cancelled) {
          console.error("Load tags failed", err);
          setErrorMsg("Load tags failed");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`/api/tag/${id}`);
      setTagData((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Delete tag failed", err);
      alert("Delete failed");
    }
  };

  if (errorMsg) return <div className="text-black">{errorMsg}</div>;

  return (
    <table className="table table-zebra">
      <thead className="text-sm text-gray-700 uppercase bg-gray-50">
        <tr className="text-black">
          <th className="py-3 px-6">#</th>
          <th className="py-3 px-6">Tag Name</th>
          <th className="py-3 px-6 text-center">Actions</th>
        </tr>
      </thead>

      <tbody>
        {tagData.map((tag, index) => (
          <tr key={tag.id} className="bg-white border-b text-black">
            <td className="py-3 px-6">{index + 1}</td>
            <td className="py-3 px-6">{tag.tag_name}</td>
            <td className="flex justify-center gap-1 py-3">
              <Link href={`/tag/view/${tag.id}`} className="btn btn-info">
                View
              </Link>
              <Link href={`/tag/edit/${tag.id}`} className="btn btn-primary">
                Edit
              </Link>
              <button
                onClick={() => handleDelete(tag.id)}
                className="btn btn-secondary"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}

        {tagData.length === 0 && (
          <tr>
            <td colSpan={3} className="py-6 text-center text-black">
              No tags found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
