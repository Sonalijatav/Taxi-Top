import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const DriverProfile = () => {
  const [driverData, setDriverData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDriverData = async () => {
      const licenseNumber = localStorage.getItem('driver_license_number');

      if (!licenseNumber) {
        navigate("/login");
        return;
      }

      try {
        const response = await axios.get('http://localhost:3000/driver/profile', {
          params: { driver_license_number: licenseNumber }
        });
        setDriverData(response.data.profile);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setError("Failed to fetch driver data.");
        setLoading(false);
      }
    };

    fetchDriverData();
  }, [navigate]);

  if (loading) {
    return <div className="text-center text-gray-500">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8">
      <h1 className="text-3xl font-bold text-center text-gray-700 mb-6">Driver Profile</h1>
      
      <div className="space-y-4">
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Name:</span>
          <span className="text-gray-800">{driverData.driver_name}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Email:</span>
          <span className="text-gray-800">{driverData.driver_emailid}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Phone:</span>
          <span className="text-gray-800">{driverData.driver_contact_info}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">License Number:</span>
          <span className="text-gray-800">{driverData.driver_license_number}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Status:</span>
          <span className="text-gray-800">{driverData.driver_status}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Allocated Taxi:</span>
          <span className="text-gray-800">{driverData.taxi_number|| 'No taxi allocated'}</span>
        </div>
      </div>
    </div>
  );
};

export default DriverProfile;
