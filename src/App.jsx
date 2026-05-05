import { useState } from "react";

export default function App() {
  const gallery = [
    "/images/bedroom1.JPG",
    "/images/bedroom2.JPG",
    "/images/bedroom3.JPG",
    "/images/kitchen1.JPG",
    "/images/dining1.JPG",
    "/images/livingarea.JPG",
    "/images/bathroom1.JPG",
    "/images/bathroom2.JPG",
    "/images/bathroom3.JPG",
    "/images/exterior1.jpeg",
    "/images/exterior2.jpeg",
    "/images/addl1.JPG",
    "/images/addl2.JPG",
  ];

  const [selectedIndex, setSelectedIndex] = useState(null);

  const nextImage = () => {
    setSelectedIndex((prev) => (prev + 1) % gallery.length);
  };

  const prevImage = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? gallery.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Hero */}
      <header
        className="relative h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('/images/bedroom1.JPG')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6 text-white">
          <h1 className="text-6xl md:text-7xl font-semibold">
            Bella Luna
          </h1>

          <p className="mt-4 text-lg md:text-xl max-w-2xl">
            Elegant comfort in the heart of Guwahati.
          </p>

          <div className="mt-8 flex gap-4">
  <a
    href="#gallery"
    className="rounded-2xl bg-white px-6 py-3 text-black font-medium"
  >
    View Photos
  </a>

  <a
    href="#booking"
    className="rounded-2xl border border-white px-6 py-3"
  >
    Book Now
  </a>
</div>
        </div>
      </header>


{/* Welcome / Features Section */}
<section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-14 items-center">

  {/* Kitchen Spotlight */}
  <img
    src="/images/kitchen1.JPG"
    className="rounded-3xl shadow-xl h-[500px] w-full object-cover"
  />

  {/* Text Side */}
  <div>
    <h2 className="text-4xl font-semibold">
      Welcome to Bella Luna
    </h2>

    <p className="mt-6 text-gray-600 leading-8">
      A peaceful modern stay designed for comfort, privacy, and elegance.
      Perfect for couples, solo travelers, work trips, and relaxing city stays.
    </p>

    <div className="grid grid-cols-2 gap-4 mt-8 text-sm">
      {[
        "Free Wi-Fi",
        "Self Check-in",
        "Air Conditioning",
        "Smart TV",
        "Parking",
        "Prime Location",
        "Clean & Safe",
        "Luxury Comfort",
      ].map((item) => (
        <div
          key={item}
          className="rounded-2xl border p-4 shadow-sm bg-white"
        >
          {item}
        </div>
      ))}
    </div>

    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-4">
        Fully Equipped Kitchen
      </h3>

      <div className="grid grid-cols-2 gap-3 text-gray-600">
        {[
          "Blender",
          "Cooking basics",
          "Crockery and cutlery",
          "Fridge",
          "Microwave",
          "Toaster",
          "Cooker",
        ].map((item) => (
          <div key={item}>• {item}</div>
        ))}
      </div>
    </div>
  </div>
</section>


      {/* Gallery */}
      <section id="gallery" className="px-6 py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-10">
            Bella Luna Gallery
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            {gallery.map((img, index) => (
              <img
                key={index}
                src={img}
                onClick={() => setSelectedIndex(index)}
                className="h-72 w-full object-cover rounded-3xl shadow-lg cursor-pointer hover:scale-105 transition duration-300"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
<section
  id="booking"
  className="bg-black text-white text-center px-6 py-20"
>
    <h2 className="text-4xl font-semibold">Ready to Stay?</h2>

  <p className="mt-4 text-gray-300">
    Reserve Bella Luna through your preferred platform.
  </p>

  <div className="mt-8 flex flex-wrap gap-4 justify-center">
    <a
      href="https://www.airbnb.co.in/rooms/1543220388635612703?source_impression_id=p3_1776689966_P3tRc3AB19l17JvY"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-2xl bg-white text-black px-8 py-4 font-medium hover:scale-105 transition"
    >
      Book on Airbnb
    </a>

    <a
      href="https://www.agoda.com/en-in/bella-luna/hotel/guwahati-in.html?cid=1844104&ds=N6gxdl%2Fq%2BOKSABF6"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-2xl border border-white px-8 py-4 font-medium hover:bg-white hover:text-black transition"
    >
      Book on Agoda
    </a>
  </div>
</section>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">

          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 text-white text-4xl"
          >
            ×
          </button>

          <button
            onClick={prevImage}
            className="absolute left-6 text-white text-5xl"
          >
            ‹
          </button>

          <img
            src={gallery[selectedIndex]}
            className="max-h-[90%] max-w-[90%] rounded-2xl"
          />

          <button
            onClick={nextImage}
            className="absolute right-6 text-white text-5xl"
          >
            ›
          </button>
        </div>
      )}

      <section className="bg-gray-100 px-6 py-20 text-center">
  <h2 className="text-4xl font-semibold">Contact Us</h2>

  <p className="mt-6 text-lg">
    <a
      href="tel:+919954096500"
      className="font-medium hover:underline"
    >
      📞 +91 99540 965400
    </a>
  </p>

  <p className="mt-3 text-lg">
    <a
      href="https://wa.me/919954096500"
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-green-600 hover:underline"
    >
      💬 WhatsApp Us
    </a>
  </p>

  <p className="mt-6 text-gray-600 leading-7 max-w-xl mx-auto">
    📍 54, Sagarika Bhawan, RG Baruah Road,<br />
    Guwahati - 781024, Assam, India
  </p>
</section>

<div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

  <div className="bg-white shadow-xl px-4 py-2 rounded-full text-sm font-medium text-gray-700">
    Need Help? Chat with Bella Luna
  </div>

  <a
    href="https://wa.me/919954096500"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-green-500 text-white px-5 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:scale-105 transition"
  >
    <span className="text-2xl">🟢</span>
    <span className="font-medium">Chat With Us</span>
  </a>

</div>
    </div>
  );
  
}

