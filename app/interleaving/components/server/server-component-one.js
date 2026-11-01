import ServerComponentTwo from "./server-component-two";

export default async function ServerComponentOne() {
    return (
        <section className="rounded-xl border border-green-500/30 bg-green-500/5 p-4 space-y-3">
            <h2 className="text-lg font-semibold text-green-400">
                Server Component
            </h2>

            <p className="text-sm text-gray-400">
                A Server Component can directly import and render another
                Server Component.
            </p>

            <ServerComponentTwo />
        </section>
    );
}