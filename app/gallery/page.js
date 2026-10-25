"use client";

import Image from "next/image";
import Link from "next/link";
import { images } from "../_lib/image";

export default function ImageGallery() {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {images.map((image) => (
                <Link
                    key={image.id}
                    href={`/images/${image.id}`}
                    scroll={false}
                    className="relative aspect-square overflow-hidden rounded-xl group"
                >
                    <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, 20vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                </Link>
            ))}
        </div>
    );
}
