
export const images = Array.from({ length: 10 }, (_, i) => ({
    id: String(i + 1),
    src: `https://picsum.photos/seed/${i + 10}/1200/900`,
    alt: `Gallery image ${i + 1}`,
}));
