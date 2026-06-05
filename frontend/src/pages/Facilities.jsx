import React from "react";
import { Wifi, ShieldCheck, Utensils, WashingMachine, BookOpen, Car } from "lucide-react";

function Facilities() {
  const facilities = [
    {
      icon: <Wifi size={40} />,
      title: "Free WiFi",
      description: "High-speed internet available 24/7.",
    },
    {
      icon: <ShieldCheck size={40} />,
      title: "24/7 Security",
      description: "CCTV monitoring and secure environment.",
    },
    {
      icon: <Utensils size={40} />,
      title: "Mess Facility",
      description: "Fresh and hygienic meals every day.",
    },
    {
      icon: <WashingMachine size={40} />,
      title: "Laundry Service",
      description: "Convenient washing facilities for students.",
    },
    {
      icon: <BookOpen size={40} />,
      title: "Study Area",
      description: "Quiet and comfortable study rooms.",
    },
    {
      icon: <Car size={40} />,
      title: "Parking",
      description: "Safe parking area for residents.",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h1 className="text-5xl font-bold mb-4">
            Our Facilities
          </h1>
          <p className="text-lg">
            Everything you need for comfortable hostel living.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {facilities.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition"
            >
              <div className="flex justify-center text-blue-600 mb-4">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

export default Facilities;