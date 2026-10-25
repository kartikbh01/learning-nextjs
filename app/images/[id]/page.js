
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { images } from "../../_lib/image";

export default async function ImagePage({ params }) {
    // when any of the images from /gallery, it will be opened in a modal view with the route /images/id while preserving the /gallery page. 
    // when the user navigates directly to /image/id this page will be rendered.
    // the (..)images/[id] in @modal is intercepted with app/images/[id]
    const { id } = await params;

    const image = images.find((item) => item.id === id);

    if (!image) notFound();

    return (
        <main className="min-h-screen bg-black text-white p-6">
            <Link
                href="/gallery"
                className="inline-block mb-6 text-white hover:text-gray-300"
            >
                &larr; Back to Gallery
            </Link>

            <div className="max-w-5xl mx-auto">
                <div className="relative aspect-[4/3]">
                    <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        priority
                        sizes="100vw"
                        className="object-contain"
                    />
                </div>

                <h1 className="text-xl mt-4">
                    {image.alt}
                </h1>
            </div>
        </main>
    );
}
