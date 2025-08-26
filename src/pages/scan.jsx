import Inputan from "@/components/dashboard/inputan";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";

export default function scan() {
    return (
        <div className="flex font-sans">
            <Sidebar />

            <div className="flex-col flex-1">
                <Header/>
                <Inputan />

            </div>
        </div>
    );
}