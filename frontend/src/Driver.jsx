import React, { useState } from 'react';
import Section1 from './Section1';
import Section2 from './Section2';
import FormSection1 from './FormSection1';

const Driver = () => {
  const [isRegister, setIsRegister] = useState(true);

  const toggleForm = () => {
    setIsRegister((prev) => !prev);
  };

  return (
    <div>
      <Section1 />
      <Section2 />
      <FormSection1 isRegister={isRegister} />
      <button onClick={toggleForm} className="w-full bg-blue-500 text-white font-bold py-2 rounded-md hover:bg-blue-600 transition duration-300">
        Switch to {isRegister ? 'Login' : 'Register'}
      </button>
    </div>
  );
};

export default Driver;