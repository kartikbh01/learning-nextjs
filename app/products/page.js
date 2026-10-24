import ComponentLabel from "../components/label";
import { Suspense } from "react";
import ProductList from "./components/product-list";
import SearchBar from "./components/search-bar";


export default function Products({ searchParams }) {

  // the deeper your async work sits in the tree, the more of the page can be prerendered. 
  // so, the searchParams is not awaited here, instead passed to ProductList which will await it there.
  // https://nextjs.org/docs/app/getting-started/caching#maximizing-the-static-shell

  // here I'm not doing await searchParams, instead passing it to ProductList and SearchBar
  // SearchBar is a client component it uses use(searchParams) and ProductList does await params
  return (
    <div className="border p-2 m-2">
      <ComponentLabel text={"/products/page.js (products page)"} />
      <SearchBar searchParams={searchParams} />
      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4">
        <Suspense fallback={<p>Loading products...</p>}>
          <ProductList searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}