import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";


export default function Header() {
    return (
        <header className="flex justify-between items-center p-4 border-b bg-blue-200">
            <div>
                <h1 className="text-lg font-semibold">6 Agustus 2025</h1>
                <p className="text-sm text-blue-950">Rabu - Week 2</p>
            </div>

            <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Key</span>
                <Avatar>
                    <AvatarImage src="/avatar.png" alt="user"/>
                    <AvatarFallback>K</AvatarFallback>
                </Avatar>
            </div>
        </header>
    )
}