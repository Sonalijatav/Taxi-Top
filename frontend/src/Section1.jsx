import React, { useEffect, useState } from 'react';
import myImage from './Driver3.png';

const Section1 = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsVisible(true);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="relative h-1/2 my-1 mb-0">
      <div className="relative w-full h-full">
        <img
          src={myImage}
          alt="About Us"
          className="object-cover w-full h-full"
          style={{
            filter: 'brightness(0.5) contrast(1.1)',
          }}
        />
        <div className="absolute inset-0 bg-black opacity-30" />
      </div>
      <div className="absolute inset-0 flex items-center pl-24">
        <h1
          className={`text-4xl font-bold text-white transition-transform duration-1000 ease-out transform ${
            isVisible ? '-translate-y-1' : 'translate-y-full'
          }`}
          style={{
            transformOrigin: 'center',
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.7)',
          }}
        >
          'Lyt' Up Your Drive<br />
          and Earn!
        </h1>
      </div>
    </div>
  );
};

export default Section1;