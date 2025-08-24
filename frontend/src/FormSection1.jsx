import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FormSection1 = ({ isRegister }) => {
  const [userData, setUserData] = useState({
    email: '',
    driverName: '',
    phoneNumber: '',
    licenseNumber: '',
    password: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      driver_emailid: userData.email,
      driver_name: userData.driverName,
      driver_contact_info: userData.phoneNumber,
      driver_license_number: userData.licenseNumber,
      driver_password: userData.password,
    };

    const endpoint = isRegister
      ? 'http://localhost:3000/register-driver'
      : 'http://localhost:3000/driver-login';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Store the driver's data in localStorage after successful login
        if (!isRegister) {
          localStorage.setItem('driver_license_number', userData.licenseNumber);
          localStorage.setItem('driver_name', userData.driverName);
        }

        // Reset form after successful submission
        setUserData({
          email: '',
          driverName: '',
          phoneNumber: '',
          licenseNumber: '',
          password: '',
        });

        if (isRegister) {
          alert('Registration successful!');
        } else {
          alert('Login successful!');
          navigate('/driver-profile');  // Navigate to profile after successful login
        }
      } else {
        alert(data.message || (isRegister ? 'Registration failed.' : 'Login failed.'));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-4xl font-bold text-pink-500 text-center mb-6">
        {isRegister ? 'Driver Registration' : 'Driver Login'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <>
            <input
              type="text"
              name="driverName"
              placeholder="Driver Name"
              value={userData.driverName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={userData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <input
              type="text"
              name="phoneNumber"
              placeholder="Phone Number"
              value={userData.phoneNumber}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <input
              type="text"
              name="licenseNumber"
              placeholder="License Number"
              value={userData.licenseNumber}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </>
        )}
        {!isRegister && (
          <input
            type="text"
            name="licenseNumber"
            placeholder="License Number"
            value={userData.licenseNumber}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        )}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={userData.password}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
        <button
          type="submit"
          className="w-full bg-pink-500 text-white font-bold py-2 rounded-md hover:bg-pink-600 transition duration-300"
        >
          {isRegister ? 'Register' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default FormSection1;