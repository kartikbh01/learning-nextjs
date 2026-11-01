"use client";

import { useState } from "react";

export default function ClientCounter() {
    const [counter, setCounter] = useState(0);

    return (
        <div className="flex items-center gap-3">
            <button
                onClick={() => setCounter((prev) => prev - 1)}
                className="rounded bg-gray-700 px-3 py-1"
            >
                -
            </button>

            <span className="font-mono">{counter}</span>

            <button
                onClick={() => setCounter((prev) => prev + 1)}
                className="rounded bg-gray-700 px-3 py-1"
            >
                +
            </button>
        </div>
    );
}