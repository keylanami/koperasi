import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Incomecard from "@/components/dashboard/Incomecard";
import Restocktable from "@/components/dashboard/Restocktable";

export default function Home(){
    return (
        <div className="flex bg-gray-50 text-gray-600 select-none">
            <Sidebar/>

            <div className="flex-1 flex flex-col">
                <Header/>

                <main className="p-6 space-y-6">
                    {}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Incomecard title="Hari Ini" amount={941} percentage={27.3} change={30500} type="up" />
                        <Incomecard title="Minggu Ini" amount={1299} percentage={-10.3} change={-140500} type="down" />
                        <Incomecard title="Bulan Ini" amount={11299} percentage={50.3} change={5600500} type="up" />
                    </div>

                    {}
                    <Restocktable/>
                </main>
            </div>
        </div>
    )
}