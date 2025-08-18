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
        console.error("Gagal menerima profil:", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  if (loading) return <p>Loading...</p>;
  if (!profile) return null;

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white shadow-lg rounded-lg p-6 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-4">
          Selamat datang, {profile.name}
        </h1>
        <img
          src={profile.avatar}
          alt="Avatar"
          className="w-24 h-24 rounded-full mx-auto my-4 border"
        />
        <p className="mb-2">
          <span className="font-semibold">Email:</span> {profile.email}
        </p>
        <p>
          <span className="font-semibold">Role:</span> {profile.role}
        </p>
      </div>
    </div>


  );
}
