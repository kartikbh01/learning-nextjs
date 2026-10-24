"use client"

import { useRouter } from "next/navigation";

export default function buyNow() {
    const router = useRouter();
    const handleClick = () => {
        console.log("placing your order")
        router.push("/products/checkout")
    }
    return <button onClick={handleClick} className="flex-1 px-5 bg-white text-black py-2 my-2 rounded-lg font-bold">
        Buy now
    </button>
}