import Link from "next/link";
import Image from "next/image";
import Pagination from "./pagination";

const LIMIT = 8;

export default async function ProductList({ searchParams }) {
  const params = await searchParams;

  const query = params?.query || "";
  const page = Math.max(1, Number(params?.page) || 1);
  const skip = (page - 1) * LIMIT;

  const res = await fetch(
    `https://dummyjson.com/products/search?q=${encodeURIComponent(
      query
    )}&limit=${LIMIT}&skip=${skip}`
  );

  const { products, total } = await res.json();

  const totalPages = Math.ceil(total / LIMIT);

  if (products.length === 0) {
    return <div>No products found</div>;
  }

  return (
    <>
      {products.map((product) => (
        <div key={product.id} className="rounded-lg border p-4">
          <Link href={`/products/${product.id}`}>
            <Image
              src={product.thumbnail}
              alt={product.title}
              width={500}
              height={500}
              className="h-48 w-full rounded-md object-cover"
            />
            <h2 className="mt-3 font-semibold">{product.title}</h2>
            <p className="mt-1 text-gray-200">${product.price}</p>
          </Link>
        </div>
      ))}
      <Pagination totalPages={totalPages} />
    </>
  );
}
