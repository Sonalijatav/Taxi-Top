import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdvertiserProfile = () => {
  const [advertiserData, setAdvertiserData] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  
  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    
    if (!token || role !== 'advertiser') {
      navigate('/Login');
    } else {
      axios.get('http://localhost:3000/api/advertisers/profile', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((response) => {
        console.log(response.data.profileData);
        setAdvertiserData(response.data.profileData);
      })
      .catch((error) => {
        setError('Failed to fetch profile data');
        console.error('Error fetching profile data:', error);
      });
    }
  }, [navigate]);

  if (error) return <div className="text-center text-red-500">{error}</div>;
  if (!advertiserData) return <div className="text-center text-gray-500">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8">
      <h1 className="text-3xl font-bold text-center text-gray-700 mb-6">Advertiser Profile</h1>
      
      <div className="space-y-4">
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Advertiser ID:</span>
          <span className="text-gray-800">{advertiserData.advertiser_id}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Name:</span>
          <span className="text-gray-800">{advertiserData.advertiser_name}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Email:</span>
          <span className="text-gray-800">{advertiserData.email}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Contact Info:</span>
          <span className="text-gray-800">{advertiserData.advertiser_contact_info}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Company:</span>
          <span className="text-gray-800">{advertiserData.advertiser_company}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Advertisement-Id:</span>
          <span className="text-gray-800">{advertiserData.advertisement_id}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Start-date:</span>
          <span className="text-gray-800">{advertiserData.advertisement_start_date}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">End-date:</span>
          <span className="text-gray-800">{advertiserData.advertisement_end_date}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Advertisement-Text:</span>
          <span className="text-gray-800">{advertiserData.advertisement_text}</span>
        </div>


      </div>
    </div>
  );
};

export default AdvertiserProfile;
