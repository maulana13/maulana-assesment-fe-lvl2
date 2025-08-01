"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/profile");

        if (res.status === 401) {
          router.push("/login");
          return;
        }

        const data = await res.json();
        setProfile(data);
      } catch (error) {
        console.error("Gagal mengambil profil:", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
  };

  if (loading) return <p>Loading...</p>;
  if (!profile) return null;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Selamat datang, {profile.name}</h1>
      <img
        src={profile.avatar}
        alt="Avatar"
        className="w-24 h-24 rounded-full my-4"
      />
      <p>Email: {profile.email}</p>
      <p>Role: {profile.role}</p>
      <button
        onClick={handleLogout}
        className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}
