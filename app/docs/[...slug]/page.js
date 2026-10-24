import { notFound } from "next/navigation";

export default async function Docs({ params }) {
  const { slug } = await params;
  // catch-all segment
  // docs/anything1/anything2 -> params -> {slug : ['anyting1', 'anything2']}
  // slug -> ['anything1', 'anything2]
  console.log(await params)

  if (slug?.length == 2) {
    return <h1> Viewing docs for feature <span className="text-blue-300">{[slug[0]]}</span> and concept <span className="text-red-300">{[slug[1]]}</span></h1>
  } else if (slug?.length == 1) {
    return <h1> Viewing docs for feature <span className="text-blue-300">{slug[0]}</span> </h1>
  } else {
    return notFound();
  }
}
