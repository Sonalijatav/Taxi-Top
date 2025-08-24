import React from 'react';
import photo3 from './management.webp';
import { FaLinkedin } from "react-icons/fa";

const ManagementTeam = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header Section */}
      <div className="w-full py-8 flex justify-center items-center">
        <h1 className="text-4xl text-pink-500 font-bold">Management Team</h1>
      </div>

      {/* Team Members Section */}
      <div className="w-full flex flex-row justify-center gap-8 px-8">
        {/* Team Member Card */}
        <div className="flex flex-col items-center p-6">
          <img
            src={photo3}
            alt="Photo 3"
            className="w-64 h-64 object-cover border-8 border-black shadow-inner shadow-gray-800 rounded-full bg-violet-800"
          />
          <div className="mt-4">
            <a
              href="(link unavailable)"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <FaLinkedin className="text-blue-700 text-2xl hover:text-blue-500 transition-colors" />
            </a>
          </div>
          <p className="text-2xl font-bold mt-4">Khushi Singh</p>
          <p className="text-xl">Position 1</p>
        </div>

        <div className="flex flex-col items-center p-6">
          <img
            src={photo3}
            alt="Photo 3"
            className="w-64 h-64 object-cover border-8 border-black shadow-inner shadow-gray-800 rounded-full bg-violet-800"
          />
          <div className="mt-4">
            <a
              href="(link unavailable)"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <FaLinkedin className="text-blue-700 text-2xl hover:text-blue-500 transition-colors" />
            </a>
          </div>
          <p className="text-2xl font-bold mt-4">Shanu Birla</p>
          <p className="text-xl">Position 2</p>
        </div>

        <div className="flex flex-col items-center p-6">
          <img
            src={photo3}
            alt="Photo 3"
            className="w-64 h-64 object-cover border-8 border-black shadow-inner shadow-gray-800 rounded-full bg-violet-800"
          />
          <div className="mt-4">
            <a
              href="(link unavailable)"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <FaLinkedin className="text-blue-700 text-2xl hover:text-blue-500 transition-colors" />
            </a>
          </div>
          <p className="text-2xl font-bold mt-4">Sonali Jatav</p>
          <p className="text-xl">Position 3</p>
        </div>

        <div className="flex flex-col items-center p-6">
          <img
            src={photo3}
            alt="Photo 3"
            className="w-64 h-64 object-cover border-8 border-black shadow-inner shadow-gray-800 rounded-full bg-violet-800"
          />
          <div className="mt-4">
            <a
              href="(link unavailable)"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <FaLinkedin className="text-blue-700 text-2xl hover:text-blue-500 transition-colors" />
            </a>
          </div>
          <p className="text-2xl font-bold mt-4">Renuka Thakur</p>
          <p className="text-xl">Position 4</p>
        </div>
      </div>
    </div>
  );
};

export default ManagementTeam;
