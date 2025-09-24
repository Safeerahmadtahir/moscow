"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-6">
      <h1 className="text-5xl font-extrabold text-gray-800 mb-6">Welcome to Our Website</h1>
      <p className="text-gray-600 mb-8 max-w-2xl">
       Moscow is the capital city of Russia and its largest city, known for its rich history, culture, and political significance. Famous landmarks include the Kremlin, Red Square, Saint Basil’s Cathedral, and the Bolshoi Theatre. Moscow is a major center for government, commerce, education, and the arts, blending historic architecture with modern skyscrapers. Its vibrant cultural life, bustling streets, and iconic landmarks make it one of the most important and recognizable cities in the world.

      </p>
      <img
        src="/s.jpg"
        alt="Hero Image"
        className="w-[650px] h-[400px] object-cover rounded-xl shadow-2xl"
      />
    </div>
  );
};

export default Home;
