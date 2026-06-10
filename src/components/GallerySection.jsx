function GallerySection() {
  const photos = [
    "/photos/photo1.jpg",
    "/photos/photo2.jpg",
    "/photos/photo3.jpg",
    "/photos/photo4.jpg",
  ];

  return (
    <section className="py-24 px-6">
      <h2 className="text-center text-5xl font-bold mb-14">Memories 📸</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt=""
            className="rounded-3xl h-80 w-full object-cover hover:scale-105 transition duration-300"
          />
        ))}
      </div>
    </section>
  );
}

export default GallerySection;
