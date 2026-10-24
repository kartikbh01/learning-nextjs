"use client"

import { useRouter } from "next/navigation";
import ComponentLabel from "../../components/label";

export default function Page() {
    const router = useRouter();
    const onClick = () => router.replace("/products")
    // router.replace() 
    return <div>
        <ComponentLabel text={"/login page.js"} />
        <button className="p-2 border-2 bg-blue-600 rounded-lg font-bold m-2" onClick={onClick}>login</button>
        <div>When you click login you'll be navigated to products,
            <br />if you try to navigate backwards in browser you'll not be able to access this page because we've used router.replace()
            <br />which doesn't store the current route in browser history stack instead it replaces it with /products</div>
    </div>
}