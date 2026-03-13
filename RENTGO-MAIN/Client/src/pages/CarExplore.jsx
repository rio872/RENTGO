import React, { useMemo, useState } from "react";
import { Fuel, Settings, Eye } from "lucide-react";

function CarExplore() {
  const [selectedType, setSelectedType] = useState("All");

  const cars = [
    {
      id: 1,
      name: "Maruti IGNIS ALPHA 1.2",
      brand: "Suzuki",
      type: "Hatchback",
      fuel: "Petrol",
      transmission: "Manual",
      image:
        "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 2,
      name: "Hyundai Creta VZI+",
      brand: "Hyundai",
      type: "SUV",
      fuel: "Petrol",
      transmission: "Manual",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 3,
      name: "Toyota Etios CROSS 1.2",
      brand: "Toyota",
      type: "Hatchback",
      fuel: "Petrol",
      transmission: "Manual",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 4,
      name: "Renault Kwid RXT 0.8",
      brand: "Renault",
      type: "Hatchback",
      fuel: "Petrol",
      transmission: "Manual",
      image:
        "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 5,
      name: "Mahindra XUV700 AX 3 P",
      brand: "Mahindra",
      type: "SUV",
      fuel: "Petrol",
      transmission: "Manual",
      image:
        "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 6,
      name: "Ford Ecosport TREND +",
      brand: "Ford",
      type: "SUV",
      fuel: "Petrol",
      transmission: "Manual",
      image:
       "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=80" ,
    },
    {
      id: 7,
      name: "Maruti IGNIS ALPHA 1.2",
      brand: "Suzuki",
      type: "Hatchback",
      fuel: "Petrol",
      transmission: "Manual",
      image:
        "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 8,
      name: "Hyundai Creta VZI+",
      brand: "Hyundai",
      type: "SUV",
      fuel: "Petrol",
      transmission: "Manual",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 9,
      name: "Toyota Etios CROSS 1.2",
      brand: "Toyota",
      type: "Hatchback",
      fuel: "Petrol",
      transmission: "Manual",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 10,
      name: "Renault Kwid RXT 0.8",
      brand: "Renault",
      type: "Hatchback",
      fuel: "Petrol",
      transmission: "Manual",
      image:
        "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 11,
      name: "Mahindra XUV700 AX 3 P",
      brand: "Mahindra",
      type: "SUV",
      fuel: "Petrol",
      transmission: "Manual",
      image:
        "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 12,
      name: "Ford Ecosport TREND +",
      brand: "Ford",
      type: "SUV",
      fuel: "Petrol",
      transmission: "Manual",
      image:
       "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const filteredCars = useMemo(() => {
    if (selectedType === "All") return cars;
    return cars.filter((car) => car.type === selectedType);
  }, [cars, selectedType]);

  return (
    <div className="min-h-screen bg-[#efefef] px-6 md:px-8 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-[240px] bg-white border border-gray-300 rounded-md px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="All">Choose Your Vehicle Type</option>
            <option value="SUV">SUV</option>
            <option value="Hatchback">Hatchback</option>
            <option value="Sedan">Sedan</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {filteredCars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition"
            >
              <div className="bg-[#f7f7f3] h-48 flex items-center justify-center overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-600">
                    {car.brand.charAt(0)}
                  </div>
                  <h3 className="text-[22px] leading-7 font-semibold text-[#343467]">
                    {car.name}
                  </h3>
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-500 mb-5">
                  <div className="flex items-center gap-2">
                    <Fuel size={16} className="text-[#6d6bb3]" />
                    <span>{car.fuel}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Settings size={16} className="text-[#6d6bb3]" />
                    <span>{car.transmission}</span>
                  </div>
                </div>

                <div className="flex gap-3 mb-4">
                  <button className="flex-1 bg-[#5f5aa7] hover:bg-[#524c98] text-white text-sm font-semibold py-3 rounded-md transition">
                    RENT NOW
                  </button>
                  <button className="flex-1 bg-[#f2aa27] hover:bg-[#e39b14] text-white text-sm font-semibold py-3 rounded-md transition">
                    BOOK NOW
                  </button>
                </div>

                <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-black transition">
                  <span>View Full Details</span>
                  <Eye size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CarExplore;