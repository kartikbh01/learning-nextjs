export default async function ServerComponentTwo() {
    // Simulating server-side asynchronous work
    const message = await Promise.resolve(
        "Rendered on the server"
    );

    return (
        <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-3">
            <h3 className="font-medium text-green-300">
                Server Component
            </h3>

            <p className="text-sm text-gray-400">
                {message}
            </p>
        </div>
    );
}