import TableAvail from "@/components/dashboard/TableAvail";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function barangtersedia(){
    return (
       <div className="flex bg-gray-50">
            <Sidebar/>
        
            <div className="flex-1 flex flex-col">
                <Header/>
                <TableAvail/>
            </div>
        </div>
    );
}