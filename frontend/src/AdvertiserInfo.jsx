import React, { useEffect, useState } from "react";
import axios from "axios";

function AdvertiserInfo() {
    const [advertisers, setAdvertisers] = useState([]);
    const [loading, setLoading] = useState(true);  
    const [error, setError] = useState(null);  

    useEffect(() => {
       
        axios.get("http://localhost:3000/api/advertisers")
            .then((response) => {
                console.log(response.data); 
                setAdvertisers(response.data);  
                setLoading(false);  
            })
            .catch((error) => {
                setError("Error fetching advertiser data");
                setLoading(false); 
            });
    }, []);

    if (loading) {
        return (
            <div className="bg-white p-10 rounded-lg shadow-lg">
                <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Advertiser Information</h2>
                <p className="text-center text-gray-500">Loading...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-white p-10 rounded-lg shadow-lg">
                <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Advertiser Information</h2>
                <p className="text-center text-red-500">{error}</p>
            </div>
        );
    }

    return (
        <div className="bg-white p-10 rounded-lg shadow-lg">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Advertiser Information</h2>

           
            <div className="overflow-x-auto p-6 rounded-xl shadow-xl bg-gradient-to-r from-indigo-400 via-blue-300 to-teal-200 bg-opacity-60 border-2 border-indigo-400">
                <table className="w-full table-auto border-collapse">
                    <thead className="bg-indigo-500 text-white">
                        <tr>
                            <th className="px-8 py-3 text-left">Name</th>
                            <th className="px-8 py-3 text-left">Email</th>
                    
                        </tr>
                    </thead>
                    <tbody>
                        {advertisers.length > 0 ? (
                            advertisers.map((adv) => (
                                <tr key={adv.advertiser_id} className="hover:bg-indigo-100 transition-all duration-300">
                                    <td className="border px-8 py-4 text-gray-700">{adv.advertiser_name}</td>
                                    <td className="border px-8 py-4 text-gray-700">{adv.advertiser_email}</td>
                                    

                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="text-center text-gray-600 py-3">No advertisers available.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default AdvertiserInfo;