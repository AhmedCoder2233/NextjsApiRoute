"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState("");

  const fetchData = async () => {
    const res = await fetch("/api/data");
    const text = await res.text(); // 👈 JSON nahi, text
    setData(text);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Data Agaya: {data ? data : "Arha h Data Wait..."}</h1>
    </>
  );
}
