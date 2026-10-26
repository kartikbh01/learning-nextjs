
import { Suspense } from "react";
import FirstRandomComponent from "./firstRandomComponent";
import SecondRandomComponent from "./secondRandomComponent";
import ThirdRandomComponent from "./thirdRandomComponent";
import Card from "./components/card";
import Skeleton from "./components/skeleton";

export default async function Streaming() {
    await new Promise((resolve) => setTimeout(resolve, 3000));

    return (
        <div className="min-h-screen bg-zinc-950 p-6">
            <div className="text-2xl m-4">Streaming with Suspense</div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <Card title="First Component">
                    <Suspense fallback={<Skeleton />}>
                        <FirstRandomComponent />
                    </Suspense>
                </Card>

                <Card title="Second Component">
                    <Suspense fallback={<Skeleton />}>
                        <SecondRandomComponent />
                    </Suspense>
                </Card>

                <Card title="Third Component">
                    <Suspense fallback={<Skeleton />}>
                        <ThirdRandomComponent />
                    </Suspense>
                </Card>
            </div>
        </div>
    );
}
