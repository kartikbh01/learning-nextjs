import Link from "next/link";
import { Card } from "../components/card";
export default function Notifications() {
    return <Card>
        <div> Notifications </div>
        <div>
            <Link className="text-blue-400" href="/complex-dashboard/archived"> Archieved </Link>
        </div>
    </Card>
}