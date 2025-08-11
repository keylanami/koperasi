import Restockinfo from "@/components/dashboard/Restockinfo";

export default function Restocktable() {
    return (


        <div className="space-y-3 font-sans bg-white rounded-lg border shadow-sm p-9 w-4xl">
        <h3 className="font-extralight text-sm ml-3">Restock Priority Information</h3>

        <br />

        <Restockinfo status="OUT OF STOCK" name="Sunlight Charcoal" code="snlg2020" stock="<10 bks"/>
        <Restockinfo status="RESTOCK" name="Indomie Rendang" code="snlg2020" stock="<20 bks"/>
        <Restockinfo status="RESTOCK" name="Bimoli Minyal 1000ml" code="snlg2020" stock="<20 bks"/>
        <Restockinfo status="RESTOCK" name="Gula" code="snlg2020" stock="<15 bks"/>
    </div>
    )

}