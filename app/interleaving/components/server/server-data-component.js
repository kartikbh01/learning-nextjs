export default async function ServerDataComponent() {
    const data = await Promise.resolve({
        title: "Server-fetched data",
        description: "This content was prepared by a Server Component."
    });

    return (
        <div className="rounded-lg bg-gray-800 p-3">
            <h3 className="font-semibold text-green-300">
                {data.title}
            </h3>

            <p className="text-sm text-gray-400">
                {data.description}
            </p>
        </div>
    );
}