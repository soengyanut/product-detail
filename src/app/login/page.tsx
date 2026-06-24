
"use client"
import { useRouter } from "next/navigation";
export default function Login() {
    const router = useRouter();
    function hamdleClick(){
        const isLoggin = true;
        if(isLoggin){
            router.push("/about");
        }
    }
    return (
        <button onClick={hamdleClick}>Login</button>
    )
}