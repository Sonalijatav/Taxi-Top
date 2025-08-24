import React, { useEffect, useState } from "react";
import axios from "axios";

function DriverInfo() {
    const [drivers, setDrivers] = useState([]);
    const [loading, setLoading] = useState(true);  
    const [error, setError] = useState(null);  

    useEffect(() => {
       
        axios.get("http://localhost:3000/api/drivers")
            .then((response) => {
                setDrivers(response.data);  
                setLoading(false);  
            })
            .catch((error) => {
                setError("Error fetching driver data");
                setLoading(false);  
            });
    }, []);

    if (loading) {
        return (
            <div className="bg-white p-10 rounded-lg shadow-lg">
                <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Driver Information</h2>
                <p className="text-center text-gray-500">Loading...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-white p-10 rounded-lg shadow-lg">
                <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Driver Information</h2>
                <p className="text-center text-red-500">{error}</p>
            </div>
        );
    }

    return (
        <div className="bg-white p-10 rounded-lg shadow-lg">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Driver Information</h2>

            
            <div className="overflow-x-auto p-6 rounded-xl shadow-xl bg-gradient-to-r from-indigo-400 via-blue-300 to-teal-200 bg-opacity-60 border-2 border-indigo-400">
                <table className="w-full table-auto border-collapse">
                    <thead className="bg-indigo-500 text-white">
                        <tr>
                            <th className="px-8 py-3 text-left">Driver Name</th>
                            <th className="px-8 py-3 text-left">Contact Info</th>
                        </tr>
                    </thead>
                    <tbody>
                        {drivers.length > 0 ? (
                            drivers.map((driver) => (
                                <tr key={driver.driver_id} className="hover:bg-indigo-100 transition-all duration-300">
                                    <td className="border px-8 py-4 text-gray-700">{driver.driver_name}</td>
                                    <td className="border px-8 py-4 text-gray-700">{driver.driver_contact_info}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="2" className="text-center text-gray-600 py-3">No drivers available.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default DriverInfo;