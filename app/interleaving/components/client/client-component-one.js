"use client";

import ClientCounter from "./client-counter";

export default function ClientComponentOne() {
    return (
        <section className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-4 space-y-3">
            <h2 className="text-lg font-semibold text-blue-400">
                Client Component
            </h2>

            <p className="text-sm text-gray-400">
                Client Components can import and render other
                Client Components also.
            </p>

            <ClientCounter />
        </section>
    );
}