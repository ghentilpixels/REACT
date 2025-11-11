// src/App.js
import React from "react";
import Card from "./Card";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        My Card Application
      </h1>
      <div className="flex flex-wrap gap-6 justify-center grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3">
        <Card
          image="https://i.pinimg.com/1200x/95/56/6b/95566b30ff6750fbc820bb26fcca9410.jpg"
          className="w-full h-48 object-cover gap-6"
          title="Beautiful Sunset"
          description="Enjoy the calm and peace of nature with this breathtaking sunset view."
        />
        <Card
          image="https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
          className="w-full h-48 object-cover gap-6"
          title="Mountain Adventure"
          description="Explore new heights and embrace adventure with our guided mountain tours."
        />
        <Card
          image="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
          className="w-full h-48 object-cover ml-6"
          title="Urban Lifestyle"
          description="Discover the rhythm of city life with our exclusive urban experiences."
        />
      </div>
    </div>
  );
}

export default App;
