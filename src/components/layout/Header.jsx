import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Date from "../dashboard/Date";


export default function Header() {
    return (
        <header className="flex justify-between items-center p-5 border-b gap-10 bg-amber-200 font-sans">

           <Date/>
            
            <div className="bg-gray-50 p-2 px-3 border rounded-2xl">
            <div className="flex items-center gap-3">
                <span className="text-sm text-gray-900">Key</span>
                <Avatar>
                    <AvatarImage src="/avatar.png" alt="user"/>
                    <AvatarFallback>K</AvatarFallback>
                </Avatar>
            </div>
            </div>
        </header>
    )
}