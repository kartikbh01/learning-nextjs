import Link from "next/link";
import { Card } from "../../components/card";
export default function Notifications() {
    return <Card>
        <div> Archived Notifications </div>
        <Link className="text-blue-400" href="/complex-dashboard/"> Default  </Link>
    </Card>
}