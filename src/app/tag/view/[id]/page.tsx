"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";

type Tag = {
  id: number;
  tag_name: string;
};

export default function ViewTagPage() {
  const params = useParams();

  const rawId = (params as { id?: string | string[] }).id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  const [tagData, setTagData] = useState<Tag | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setIsLoading(false);
      setErrorMsg("Missing id");
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setErrorMsg(null);

    (async () => {
      try {
        // ✅ ใช้ relative URL
        const result = await axios.get<Tag>(`/api/tag/${id}`);
        if (!cancelled) setTagData(result.data);
      } catch (err) {
        if (!cancelled) {
          console.error("Request failed", err);
          setErrorMsg("Request failed");
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (isLoading) return <div className="max-w-2xl mx-auto mt-5">Loading...</div>;
  if (errorMsg) return <div className="max-w-2xl mx-auto mt-5">{errorMsg}</div>;
  if (!tagData) return <div className="max-w-2xl mx-auto mt-5">Not found</div>;

  return (
    <div className="max-w-2xl mx-auto mt-5">
      <h1 className="text-2xl text-center mb-2">View Tag</h1>

      <table className="table table-zebra">
        <thead className="text-sm text-gray-700 uppercase bg-gray-50">
          <tr>
            <th>ID</th>
            <th>Tag Name</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>{tagData.id}</td>
            <td>{tagData.tag_name}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
