import ClientComponentOne from "./components/client/client-component-one";
import ClientComponentTwo from "./components/client/client-component-two";
import ServerComponentOne from "./components/server/server-component-one";
import ServerComponentTwo from "./components/server/server-component-two";

export default function InterleavingPage() {
    return <div>
        <div className="text-2xl m-2">Interleaving page</div>
        <div className="flex gap-4 flex-col">

            <ServerComponentOne />
            Server component inside server component works ✅
            <br />
            <br />


            <ClientComponentOne />
            Client component inside a server component works ✅
            <br />
            <br />

            <ClientComponentTwo>
                <ServerComponentTwo />
            </ClientComponentTwo>
            Direct import of server component inside a client component tries to make it a client component but fails if it encounters server component functionalities like async/await
            <br />But if a client component accepts a child prop, a server component can be passed to it from a parent server component. It remains a true server component.
        </div>

    </div>
}