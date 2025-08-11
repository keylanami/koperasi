import { Badge } from "@/components/ui/badge";

export default function Restockinfo({status, name, code, stock}){

    const badgeColor =
    status === "OUT OF STOCK"
    ? "bg-red-100 text-red-600"
    : "bg-yellow-100 text-yellow-600";

    return (
        <div className="flex justify-between items-center p-3 w-4l font-sans bg-white rounded-lg border shadow-sm">

            <div className="flex items-center gap-3">
                <Badge className={`${badgeColor} font-semibold px-3`}>
                    {status}
                </Badge>
                


                <span className="font-medium">
                    {name}
                </span>
            </div>

            <div className="text-sm text-gray-500">
                {code} | {stock}
            </div>
        </div>


    );
}