
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ImageModal({ image }) {
    const router = useRouter();

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => router.back()} // when clicked outside the modal, navigate back to /gallery
            role="presentation"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label={image.alt}
                className="relative w-full max-w-4xl"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    onClick={() => router.back()} // when clicked on x , navigate back to gallery
                    className="absolute -top-12 right-0 text-white text-3xl hover:text-gray-300"
                    aria-label="Close modal"
                >
                    &times;
                </button>

                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 896px"
                        className="object-contain"
                    />
                </div>

                <p className="text-white text-center mt-4">
                    {image.alt}
                </p>
            </div>
        </div>
    );
}
