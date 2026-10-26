export default function Card({ title, children }) {
    return (
        <div className="overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900 shadow-lg">
            {/* Static header */}
            <div className="border-b border-zinc-700 bg-zinc-800 px-5 py-4">
                <h2 className="text-lg font-semibold text-zinc-200">
                    {title}
                </h2>
            </div>

            {/* Streamed body */}
            <div className="min-h-20 bg-zinc-900 p-5">
                {children}
            </div>
        </div>
    );
}