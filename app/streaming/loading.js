export default function Loading() {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">

            <h2 className="text-lg font-semibold text-2xl">
                Streaming with loading.js
            </h2>

            <p className="text-sm text-gray-400 animate-pulse">
                Loading... (intentional delay)
            </p>
        </div>
    );
}