import { useState } from 'react'
import Card from './Components/Card';


function App() {
  const cardData = [
    {
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
      title: "Mountain Adventure",
      description:
        "Explore breathtaking mountain ranges and discover nature's majestic beauty in pristine wilderness.",
      link: "#",
    },
    {
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=300&fit=crop",
      title: "Ocean Paradise",
      description:
        "Dive into crystal clear waters and experience the serene beauty of tropical beaches.",
      link: "#",
    },
    {
      image:
        "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=500&h=300&fit=crop",
      title: "Urban Explorer",
      description:
        "Discover vibrant city life, modern architecture, and the pulse of metropolitan culture.",
      link: "#",
    },
    {
      image:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=300&fit=crop",
      title: "Forest Retreat",
      description:
        "Find peace in lush green forests and reconnect with the tranquility of nature.",
      link: "#",
    },
  ];

  return (
    <>
    
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              Explore Destinations
            </h1>
            <p className="text-xl text-gray-600">
              Discover amazing places around the world
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cardData.map((card, index) => (
              <Card
                key={index}
                image={card.image}
                title={card.title}
                description={card.description}
                link={card.link}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App
