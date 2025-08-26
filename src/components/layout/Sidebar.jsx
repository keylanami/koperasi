import Link from "next/link";
import { FiGrid, FiShoppingBag, FiBox, FiTruck } from "react-icons/fi";
import { useRouter } from "next/router";
import { useState } from "react";
import { ArrowRight, ArrowLeftCircleIcon, ArrowRightCircleIcon, ScanBarcodeIcon } from "lucide-react";

const menu = [
  { name: "Dashboard", icon: <FiGrid />, path: "/" },
  { name: "Riwayat Transaksi", icon: <FiShoppingBag />, path: "/transaksi" },
  { name: "Barang Tersedia", icon: <FiBox />, path: "/barangtersedia" },
  { name: "Barang Masuk", icon: <FiTruck />, path: "/barangmasuk" },
  { name: "Input", icon: <ScanBarcodeIcon/>, path: "/scan"}
];

export default function Sidebar() {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? "w-16" : "w-56 py-10"
      } bg-amber-50 h-screen border-r font-sans transition-all duration-300`}
    >
      <div className="flex justify-start p-2 text-gray-500 cursor-pointer mb-2">
        <button onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ArrowRightCircleIcon className="cursor-pointer m-2 mt-10" size={22} /> : <ArrowLeftCircleIcon size={22} />}
        </button>
      </div>

      <div className="px-2 space-y-2">
        {menu.map((item, idx) => {
          const isActive = router.pathname === item.path;

          return (
            <Link
              key={idx}
              href={item.path}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition cursor-pointer
                ${
                  isActive
                    ? "bg-purple-700 text-white text-sm font-extrabold"
                    : "text-gray-700 hover:bg-purple-700 hover:text-white text-sm font-extralight"
                }`}
            >
              {item.icon}
              {!collapsed && <span className="font-medium">{item.name}</span>}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
