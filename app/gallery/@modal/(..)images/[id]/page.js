
import ImageModal from "../../../ImageModal";
import { images } from "../../../../_lib/image";
import { notFound } from "next/navigation";

export default async function InterceptedImagePage({ params }) {
    const { id } = await params;

    const image = images.find((item) => item.id === id);

    if (!image) notFound();

    return <ImageModal image={image} />;
}