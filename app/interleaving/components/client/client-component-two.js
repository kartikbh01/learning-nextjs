"use client";

import { useState } from "react";

export default function ClientComponentTwo({ children }) {
    const [isVisible, setIsVisible] = useState(true);

    return (
        <section className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-4 space-y-3">
            <h2 className="text-lg font-semibold text-purple-400">
                Client Component
            </h2>

            <p className="text-sm text-gray-400">
                This Client Component receives server-rendered content
                through its children prop.
            </p>

            <button
                onClick={() => setIsVisible((prev) => !prev)}
                className="rounded bg-purple-500 px-3 py-2 text-sm"
            >
                Toggle children
            </button>

            {isVisible && (
                <div className="rounded-lg border border-purple-500/20 p-3">
                    {children}
                </div>
            )}
        </section>
    );
}