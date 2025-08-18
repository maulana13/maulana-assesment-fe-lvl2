"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    fetch("/api/products", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          throw new Error("Tidak memiliki otorisasi");
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setProducts([]);
          setError("Data produk tidak valid");
        }
      })
      .catch((err) => {
        setError(err.message);
      });
  }, [router]);

  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Daftar Produk</h1>
      
      {products.length === 0 ? (
        <p className="text-center text-gray-500">Produk Tidak Ditemukan</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden shadow-md">
            <thead>
              <tr className="bg-gradient-to-r from-blue-500 to-blue-700 text-white">
                <th className="border px-4 py-2">ID</th>
                <th className="border px-4 py-2">Product Name</th>
                <th className="border px-4 py-2">Product Brand</th>
                <th className="border px-4 py-2">Product Owner</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p, index) => (
                <tr
                  key={`${p.product_id}-${index}`}
                  className="hover:bg-blue-50 transition-colors"
                >
                  <td className="border px-4 py-2 text-center">{p.product_id}</td>
                  <td className="border px-4 py-2">{p.product_name}</td>
                  <td className="border px-4 py-2">{p.product_brand}</td>
                  <td className="border px-4 py-2">{p.owner_name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

}
