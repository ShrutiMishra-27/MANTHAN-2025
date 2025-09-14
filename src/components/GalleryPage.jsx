const images = [
  'assets/gallery/hackathon/hackathon.jpg',
  'assets/gallery/hackathon/hackathon1.jpg',
  'assets/gallery/hackathon/prizeDistributionCeremony.jpg',
  'assets/gallery/hackathon/manthonWrapUp.jpg',
  'assets/gallery/hackathon/hackathon2.jpg',
  'assets/gallery/comedyNights/JaspreetSingh.jpg',
];

export default function GalleryPage() {
  return (
    <div className="container-max py-32 min-h-screen">
      <h1 id= "gallery" className="text-4xl font-bold text-center">MANTHAN 2024 Gallery</h1>
      <p className="mt-4 text-slate-300 text-center max-w-2xl mx-auto">
        A glimpse into the energy, innovation, and excitement of last year's fest.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {images.map((src, index) => (
          <div key={index} className="glass rounded-xl p-2">
            <img src={src} alt={`Manthan 2024 - Image ${index + 1}`} className="rounded-lg w-full h-auto object-cover hover:scale-105 transition-transform duration-300"/>
          </div>
        ))}
    <script>window.onbeforeunload = function () {
  window.scrollTo(0, 0)}
  </script>
      </div>
    </div>
  );
}

