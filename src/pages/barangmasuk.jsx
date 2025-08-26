import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import TableMasuk from "@/components/dashboard/TableMasuk";

export default function barangmasuk() {
    return (
         <div className="flex bg-gray-50">
                    <Sidebar/>
        
                    <div className="flex-1 flex flex-col">
                        <Header/>
                        <TableMasuk/>
                    </div>
        </div>
    );
}