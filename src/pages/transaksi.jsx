import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function transaksi(){
    return (
        <div className="flex font-sans">
            <Sidebar/>

            <div className="flex flex-1 flex-col bg-amber-50">
            <Header/>
            

            </div>
        </div>
    );
}