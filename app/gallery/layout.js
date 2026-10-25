export default function GalleryLayout({ children, modal }) {
    return (
        <>
            <div className="w-full p-4">
                <h2 className="text-2xl font-bold mb-6">
                    Image Gallery
                </h2>
                {children}
            </div>
            {modal}
        </>
    )

}