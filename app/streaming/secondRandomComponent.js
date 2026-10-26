export default async function SecondRandomComponent() {
    await new Promise((resolve) => setTimeout(resolve, 4000));

    return (
        <div className="space-y-3">
            <span className="text-sm font-medium text-emerald-400">
                Loaded successfully
            </span>
            <p className="text-sm leading-6 text-slate-100">
                SecondRandomComponent content is now available.
            </p>
        </div>
    );
}