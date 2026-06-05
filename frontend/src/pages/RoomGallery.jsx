import { useState } from "react";

function RoomGallery() {
  const images = [
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    "https://images.unsplash.com/photo-1566665797739-1674de7a421a",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
    "https://images.unsplash.com/photo-1615874959474-d609969a20ed",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    "https://images.unsplash.com/photo-1501183638710-841dd1904471",
     "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
  ];

  const [selected, setSelected] = useState(null);

  return (
    <div className="py-20 bg-slate-50">

      {/* Heading */}
      <h2 className="text-4xl font-bold text-center mb-12 text-violet-700">
        Hostel Room Gallery
      </h2>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {images.map((img, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition"
            onClick={() => setSelected(img)}
          >
            <img
              src={`${img}?w=600`}
              alt="room"
              className="h-56 w-full object-cover"
            />
          </div>
        ))}

      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <img
            src={selected}
            alt="preview"
            className="max-h-[80%] max-w-[90%] rounded-xl"
          />
        </div>
      )}

    </div>
  );
}

export default RoomGallery;