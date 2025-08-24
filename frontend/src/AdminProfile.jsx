import React, { useState } from "react";
import CarInfo from "./CarInfo";
import AdvertiserInfo from "./AdvertiserInfo";
import DriverInfo from "./DriverInfo";

function AdminProfile() {
    const [activeTab, setActiveTab] = useState("car");

    const renderContent = () => {
        switch (activeTab) {
            case "car":
                return <CarInfo />;
            case "advertiser":
                return <AdvertiserInfo />;
            case "driver":
                return <DriverInfo />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-white p-10 mt-20">
            
            <h1 className="text-4xl font-semibold text-gray-800 mb-8 text-center drop-shadow-md">
                Admin Dashboard
            </h1>

            {/* Navigation Buttons */}
            <div className="flex justify-center space-x-6 mb-8">
                <button
                    onClick={() => setActiveTab("car")}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-400 via-blue-300 to-teal-200 text-white rounded-full shadow-md hover:bg-gradient-to-r hover:from-indigo-500 hover:via-blue-400 hover:to-teal-300 transition-all ease-in-out duration-300 transform hover:scale-105"
                >
                    Cars Available
                </button>
                <button
                    onClick={() => setActiveTab("advertiser")}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-400 via-blue-300 to-teal-200 text-white rounded-full shadow-md hover:bg-gradient-to-r hover:from-indigo-500 hover:via-blue-400 hover:to-teal-300 transition-all ease-in-out duration-300 transform hover:scale-105"
                >
                    Advertisers
                </button>
                <button
                    onClick={() => setActiveTab("driver")}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-400 via-blue-300 to-teal-200 text-white rounded-full shadow-md hover:bg-gradient-to-r hover:from-indigo-500 hover:via-blue-400 hover:to-teal-300 transition-all ease-in-out duration-300 transform hover:scale-105"
                >
                    Drivers
                </button>
            </div>

           
            <div className="p-8 rounded-2xl shadow-xl max-w-4xl mx-auto mt-6 bg-white bg-opacity-60 border-2 border-indigo-400">
                {renderContent()}
            </div>
        </div>
    );
}

export default AdminProfile;