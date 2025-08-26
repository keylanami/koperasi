import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function Incomecard({title, amount, percentage, change, type}) {
    const color =
        type === "up"
        ? "text-green-500 bg-green-100"
        : type === "down"
        ? "text-red-500 bg-red-100"
        : "texxt-gray-500 bg-gray-100";

    return (
        <Card className={`font-sans overflow-x-auto`}>
            <CardHeader>
                <CardTitle className="text-xl text-gray-900 font-bold pb-5"> <span>Pendapatan </span>
                {title}
                </CardTitle>


                <CardContent>
                    <h2 className="text-right text-sm font-light mb-5">
                        Rp. <span className= "text-3xl font-bold">{amount.toLocaleString("id-ID")}
                            
                            <span className="text-gray-400 font-light">
                                .000</span></span>
                    </h2>
                    

                    <div className="flex items-center justify-end gap-2 text-sm mt-2">
                        <span className={`px-2 py-1 rounded-full ${color}`}>{percentage}%
                        </span>

                        <span className="text-gray-800">
                            {change > 0 ? `+${change.toLocaleString("id-ID")}` :  change.toLocaleString("id-ID")}
                        </span>
                    </div>
                </CardContent>
            </CardHeader>
        </Card>
    );
}