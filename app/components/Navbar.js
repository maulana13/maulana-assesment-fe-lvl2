"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, setUser } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    router.push("/login");
  };

  if (!user) return null;

  return (
    <nav className="flex justify-between items-center bg-gray-800 text-white px-6 py-3">
      <div className="flex gap-4">
        <Link href="/products">Produk</Link>
        <Link href="/profile">Profil</Link>
      </div>
      <div className="flex items-center gap-4">
        <span>{user?.name}</span>
        <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
