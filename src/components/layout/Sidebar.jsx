import Link from "next/link";
import { FiGrid, FiShoppingBag, FiBox, FiTruck } from "react-icons/fi";
import { useRouter } from "next/router";

const menu = [
  { name: "Dashboard", icon: <FiGrid />, path: "/" },
  { name: "Transaksi", icon: <FiShoppingBag />, path: "/transaksi" },
  { name: "Barang Tersedia", icon: <FiBox />, path: "/barang" },
  { name: "Barang Masuk", icon: <FiTruck />, path: "/barangmasuk" },
];

export default function Sidebar() {
  const router = useRouter();

  return (
    <aside className="bg-amber-50 w-56 h-screen border-r font-sans">
      <div className="py-60 px-4 space-y-2">
        {menu.map((item, idx) => {
          const isActive = router.pathname === item.path;

          return (
            <Link
              key={idx}
              href={item.path}
              className={`flex items-center gap-3 px-5 py-3 rounded-xl transition cursor-pointer
                ${
                  isActive
                    ? "bg-purple-700 text-white"
                    : "bg-teal-50 text-gray-700 hover:bg-purple-700 hover:text-white"
                }`}
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
