import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Incomecard from "@/components/dashboard/Incomecard";
import Restockinfo from "@/components/dashboard/Restockinfo";

export default function Home(){
    return (
        <div className="flex bg-gray-50">
            <Sidebar/>

            <div className="flex-1 flex flex-col">
                <Header/>

                <main className="p-6 space-y-6">
                    {}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Incomecard title="Hari Ini" amount={2990} percentage={27.3} change={30500} type="up" />
                        <Incomecard title="Minggu Ini" amount={1299} percentage={-10.3} change={-140500} type="down" />
                        <Incomecard title="Bulan Ini" amount={11299} percentage={50.3} change={5600500} type="up" />
                    </div>

                    {}
                    <div className="space-y-3">
                        <h3 className="font-semibold text-lg italic">Restock Priority Information</h3>
                        <Restockinfo status="OUT OF STOCK" name="Sunlight Charcoal" code="snlg2020" stock="<10 bks"/>
                        <Restockinfo status="RESTOCK" name="Indomie Rendang" code="snlg2020" stock="<20 bks"/>
                        <Restockinfo status="RESTOCK" name="Bimoli Minyal 1000ml" code="snlg2020" stock="<20 bks"/>
                        <Restockinfo status="RESTOCK" name="Gula" code="snlg2020" stock="<15 bks"/>


                    </div>

                </main>
            </div>
        </div>
    )
}