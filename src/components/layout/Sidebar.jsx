import { Triangle } from "lucide-react";
import { FiGrid, FiShoppingBag, FiBox, FiTruck } from "react-icons/fi";

const menu = [
    { name: "Dashboard", icon: <FiGrid/>, active: true},
    { name: "Transaksi", icon: <FiShoppingBag/>, active: true},
    { name: "Barang Tersedia", icon: <FiBox/>, active: true},
    { name: "Barang Masuk", icon: <FiTruck/>, active: true},
];

export default function Sidebar(){
    return (
        <aside className="bg-amber-50 w-56 h-screen border-r">

            <div className="">
                <div className="py-20 px-4 space-y-2">
                    {menu.map((item, idx) => (
                        <div
                        key={idx}
                        className={`flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition ${item.active ? "bg-orange-500 text-white" : "text-gray-700 hover:bg-gray-100"}`}>
                        
                        {item.icon}
                        <span className="font-medium">{item.name}</span>
                    </div>
                    ))}
                </div>
            </div>
        </aside>
    )
}