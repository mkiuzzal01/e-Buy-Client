import React from "react";

const Filter_Modal = ({ isOpen, setIsOpen, setFilter }) => {
  const categories = [
    "Smartphone",
    "Laptop",
    "Gaming Console",
    "Drone",
    "Smart Home",
    "Headphones",
    "Television",
    "Tablet",
    "Desktop",
    "Streaming Device",
    "Smartwatch",
    "Camera",
    "Mouse",
    "Monitor",
    "Fitness Tracker",
    "Earbuds",
    "Accessories",
    "Speaker",
    "Smart Speaker",
  ];

  const brandNames = [
    "Apple",
    "Asus",
    "Sony",
    "DJI",
    "Google",
    "Samsung",
    "Roku",
    "HP",
    "Logitech",
    "LG",
    "GoPro",
    "Fitbit",
    "Canon",
    "NVIDIA",
    "Bose",
    "Dell",
    "Nikon",
    "Amazon",
    "Razer",
    "Microsoft",
  ];
  const priceRange = [
    "1 to 100",
    "100 to 200",
    "200 to 500",
    "500 to 1000",
    "1000 to 2000",
    "2000 to 5000",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const brand = form.Brand.value;
    const category = form.Category.value;
    const price = form.Price.value;
    setFilter({ brand, category, price });
  };

  return (
    <div className="relative flex justify-center">
      <button
        onClick={() => setIsOpen(true)}
        className="btn rounded-none bg-[#CBE4DE]"
      >
        Categorization
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-10 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-sm p-6 overflow-hidden bg-white rounded-lg shadow-xl">
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setIsOpen(false)}
                className="btn rounded-none text-red-400"
              >
                X
              </button>
            </div>

        </div>
    </div>
  );
};

export default Filter_Modal;
