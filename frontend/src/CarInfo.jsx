// // // // // // // // import React, { useEffect, useState } from "react";
// // // // // // // // import axios from "axios";

// // // // // // // // function CarInfo() {
// // // // // // // //     const [cars, setCars] = useState([]);
// // // // // // // //     const [loading, setLoading] = useState(true); 
// // // // // // // //     const [error, setError] = useState(null);  

// // // // // // // //     useEffect(() => {
        
// // // // // // // //         axios.get("http://localhost:3000/api/cars")
// // // // // // // //             .then((response) => {
// // // // // // // //                 setCars(response.data);  
// // // // // // // //                 setLoading(false);  
// // // // // // // //             })
// // // // // // // //             .catch((error) => {
// // // // // // // //                 setError("Error fetching car data");
// // // // // // // //                 setLoading(false);  
// // // // // // // //             });
// // // // // // // //     }, []);

// // // // // // // //     if (loading) {
// // // // // // // //         return (
// // // // // // // //             <div className="bg-white p-10 rounded-lg shadow-lg">
// // // // // // // //                 <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Available Cars</h2>
// // // // // // // //                 <p className="text-center text-gray-500">Loading...</p>
// // // // // // // //             </div>
// // // // // // // //         );
// // // // // // // //     }

// // // // // // // //     if (error) {
// // // // // // // //         return (
// // // // // // // //             <div className="bg-white p-10 rounded-lg shadow-lg">
// // // // // // // //                 <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Available Cars</h2>
// // // // // // // //                 <p className="text-center text-red-500">{error}</p>
// // // // // // // //             </div>
// // // // // // // //         );
// // // // // // // //     }

// // // // // // // //     return (
// // // // // // // //         <div className="bg-white p-10 rounded-lg shadow-lg">
// // // // // // // //             <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Available Cars</h2>

            
// // // // // // // //             <div className="overflow-x-auto p-6 rounded-xl shadow-xl bg-gradient-to-r from-indigo-400 via-blue-300 to-teal-200 bg-opacity-60 border-2 border-indigo-400">
// // // // // // // //                 <table className="w-full table-auto border-collapse">
// // // // // // // //                     <thead className="bg-indigo-500 text-white">
// // // // // // // //                         <tr>
// // // // // // // //                             <th className="px-8 py-3 text-left ">Car Number</th>
// // // // // // // //                             <th className="px-8 py-3 text-left ">Status</th>
// // // // // // // //                             <th className="px-8 py-3 text-left ">Slots</th>

// // // // // // // //                         </tr>
// // // // // // // //                     </thead>
// // // // // // // //                     <tbody>
// // // // // // // //                         {cars.length > 0 ? (
// // // // // // // //                             cars.map((car) => (
// // // // // // // //                                 <tr key={car.car_number} className="hover:bg-indigo-100 transition-all duration-300">
// // // // // // // //                                     <td className="border px-8 py-4 text-gray-700 ">{car.taxi_no}</td>
// // // // // // // //                                     <td className="border px-8 py-4 text-gray-700 ">{car.taxi_status}</td>
// // // // // // // //                                     <td className="border px-8 py-4 text-gray-700">{car.slot_no || 'N/A'}</td>
                                    
// // // // // // // //                                 </tr>
// // // // // // // //                             ))
// // // // // // // //                         ) : (
// // // // // // // //                             <tr>
// // // // // // // //                                 <td colSpan="4" className="text-center text-gray-600 py-3">No cars available.</td>
// // // // // // // //                             </tr>
// // // // // // // //                         )}
// // // // // // // //                     </tbody>
// // // // // // // //                 </table>
// // // // // // // //             </div>
// // // // // // // //         </div>
// // // // // // // //     );
// // // // // // // // }

// // // // // // // // export default CarInfo;







// // // // ////////////////////
// // // // import React, { useEffect, useState } from "react";
// // // // import axios from "axios";

// // // // function CarInfo() {
// // // //     const [cars, setCars] = useState([]);
// // // //     const [searchTerm, setSearchTerm] = useState("");
// // // //     const [statusFilter, setStatusFilter] = useState("");
// // // //     const [sortField, setSortField] = useState("taxi_no");
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [error, setError] = useState(null);

// // // //     useEffect(() => {
// // // //         fetchCars();
// // // //     }, []);

// // // //     const fetchCars = async () => {
// // // //         try {
// // // //             const response = await axios.get("http://localhost:3000/api/cars");
// // // //             setCars(response.data);
// // // //             setLoading(false);
// // // //         } catch (error) {
// // // //             setError("Error fetching car data");
// // // //             setLoading(false);
// // // //         }
// // // //     };

// // // //     const handleDelete = async (taxi_no) => {
// // // //         if (window.confirm("Are you sure you want to delete this car?")) {
// // // //             try {
// // // //                 await axios.delete(`http://localhost:3000/api/cars/${taxi_no}`);
// // // //                 fetchCars();
// // // //             } catch (error) {
// // // //                 alert("Failed to delete car.");
// // // //             }
// // // //         }
// // // //     };

// // // //     const filteredAndSortedCars = cars
// // // //         .filter((car) => {
// // // //             const matchesSearch = car.taxi_no.toLowerCase().includes(searchTerm.toLowerCase());
// // // //             const matchesStatus = statusFilter ? car.taxi_status.toLowerCase() === statusFilter.toLowerCase() : true;
// // // //             return matchesSearch && matchesStatus;
// // // //         })
// // // //         .sort((a, b) => {
// // // //             // If search term exists, show matching taxi first
// // // //             if (searchTerm) {
// // // //                 const aMatch = a.taxi_no.toLowerCase().includes(searchTerm.toLowerCase()) ? -1 : 1;
// // // //                 const bMatch = b.taxi_no.toLowerCase().includes(searchTerm.toLowerCase()) ? -1 : 1;
// // // //                 if (aMatch !== bMatch) return aMatch - bMatch;
// // // //             }

// // // //             if (sortField === "slot_no") {
// // // //                 // Sort by slot number
// // // //                 const aSlot = a.slot_no || "";
// // // //                 const bSlot = b.slot_no || "";
// // // //                 return aSlot.localeCompare(bSlot);
// // // //             } else {
// // // //                 // Default sort
// // // //                 if (a[sortField] < b[sortField]) return -1;
// // // //                 if (a[sortField] > b[sortField]) return 1;
// // // //                 return 0;
// // // //             }
// // // //         });

// // // //     if (loading) {
// // // //         return <p>Loading...</p>;
// // // //     }

// // // //     if (error) {
// // // //         return <p>{error}</p>;
// // // //     }

// // // //     return (
// // // //         <div className="bg-white p-10 rounded-lg shadow-lg">
// // // //             <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Available Cars</h2>

// // // //             {/* Search and Controls */}
// // // //             <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
// // // //                 <input
// // // //                     type="text"
// // // //                     placeholder="Search by Car Number..."
// // // //                     value={searchTerm}
// // // //                     onChange={(e) => setSearchTerm(e.target.value)}
// // // //                     className="px-4 py-2 border border-gray-400 rounded-lg w-full md:w-1/3"
// // // //                 />

// // // //                 {/* Status Filter - Styled Like a Button */}
// // // //                 <div className="relative w-full md:w-1/4">
// // // //                     <select
// // // //                         value={statusFilter}
// // // //                         onChange={(e) => setStatusFilter(e.target.value)}
// // // //                         className="appearance-none w-full px-4 py-2 bg-indigo-500 text-white rounded-lg cursor-pointer"
// // // //                     >
// // // //                         <option value="">All Status</option>
// // // //                         <option value="Active">Active</option>
// // // //                         <option value="Inactive">Inactive</option>
// // // //                     </select>
// // // //                     {/* Dropdown Icon */}
// // // //                     <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
// // // //                         ▼
// // // //                     </div>
// // // //                 </div>

// // // //                 {/* Sort Buttons */}
// // // //                 <div className="flex gap-4">
// // // //                     <button onClick={() => setSortField("taxi_no")} className="px-4 py-2 bg-indigo-500 text-white rounded-lg">Sort by Car No</button>
// // // //                     <button onClick={() => setSortField("slot_no")} className="px-4 py-2 bg-indigo-500 text-white rounded-lg">Sort by Slot</button>
// // // //                 </div>
// // // //             </div>

// // // //             {/* Cars Table */}
// // // //             <div className="overflow-x-auto">
// // // //                 <table className="w-full table-auto border-collapse">
// // // //                     <thead className="bg-indigo-500 text-white">
// // // //                         <tr>
// // // //                             <th className="px-8 py-3 text-left">Car Number</th>
// // // //                             <th className="px-8 py-3 text-left">Status</th>
// // // //                             <th className="px-8 py-3 text-left">Slot</th>
// // // //                             <th className="px-8 py-3 text-left">Actions</th>
// // // //                         </tr>
// // // //                     </thead>
// // // //                     <tbody>
// // // //                         {filteredAndSortedCars.length > 0 ? (
// // // //                             filteredAndSortedCars.map((car) => (
// // // //                                 <tr key={car.taxi_no} className="hover:bg-indigo-100 transition-all">
// // // //                                     <td className="border px-8 py-4">{car.taxi_no}</td>
// // // //                                     <td className="border px-8 py-4">{car.taxi_status}</td>
// // // //                                     <td className="border px-8 py-4">{car.slot_no || "N/A"}</td>
// // // //                                     <td className="border px-8 py-4">
// // // //                                         <button
// // // //                                             onClick={() => handleDelete(car.taxi_no)}
// // // //                                             className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
// // // //                                         >
// // // //                                             Delete
// // // //                                         </button>
// // // //                                     </td>
// // // //                                 </tr>
// // // //                             ))
// // // //                         ) : (
// // // //                             <tr>
// // // //                                 <td colSpan="4" className="text-center text-gray-600 py-4">No cars available.</td>
// // // //                             </tr>
// // // //                         )}
// // // //                     </tbody>
// // // //                 </table>
// // // //             </div>
// // // //         </div>
// // // //     );
// // // // }

// // // // export default CarInfo;


// // // import React, { useEffect, useState } from "react";
// // // import axios from "axios";

// // // function CarInfo() {
// // //     const [cars, setCars] = useState([]);
// // //     const [searchTerm, setSearchTerm] = useState("");
// // //     const [statusFilter, setStatusFilter] = useState("");
// // //     const [sortField, setSortField] = useState("taxi_no");
// // //     const [loading, setLoading] = useState(true);
// // //     const [error, setError] = useState(null);

// // //     useEffect(() => {
// // //         fetchCars();
// // //     }, []);

// // //     const fetchCars = async () => {
// // //         try {
// // //             const response = await axios.get("http://localhost:3000/api/cars");
// // //             setCars(response.data);
// // //             setLoading(false);
// // //         } catch (error) {
// // //             setError("Error fetching car data");
// // //             setLoading(false);
// // //         }
// // //     };

// // //     const handleDelete = async (taxi_no) => {
// // //         if (window.confirm("Are you sure you want to delete this car?")) {
// // //             try {
// // //                 await axios.delete(`http://localhost:3000/api/cars/${taxi_no}`);
// // //                 fetchCars();
// // //             } catch (error) {
// // //                 alert("Failed to delete car.");
// // //             }
// // //         }
// // //     };

// // //     const filteredAndSortedCars = cars
// // //         .filter((car) => {
// // //             const matchesSearch = car.taxi_no.toLowerCase().includes(searchTerm.toLowerCase());
// // //             const matchesStatus = statusFilter ? car.taxi_status.toLowerCase() === statusFilter.toLowerCase() : true;
// // //             return matchesSearch && matchesStatus;
// // //         })
// // //         .sort((a, b) => {
// // //             // If search term exists, show matching taxi first
// // //             if (searchTerm) {
// // //                 const aMatch = a.taxi_no.toLowerCase().includes(searchTerm.toLowerCase()) ? -1 : 1;
// // //                 const bMatch = b.taxi_no.toLowerCase().includes(searchTerm.toLowerCase()) ? -1 : 1;
// // //                 if (aMatch !== bMatch) return aMatch - bMatch;
// // //             }

// // //             if (sortField === "slot_no") {
// // //                 // Sort by slot number
// // //                 const aSlot = a.slot_no || "";
// // //                 const bSlot = b.slot_no || "";
// // //                 return aSlot.localeCompare(bSlot);
// // //             } else {
// // //                 // Default sort
// // //                 if (a[sortField] < b[sortField]) return -1;
// // //                 if (a[sortField] > b[sortField]) return 1;
// // //                 return 0;
// // //             }
// // //         });

// // //     if (loading) {
// // //         return <p>Loading...</p>;
// // //     }

// // //     if (error) {
// // //         return <p>{error}</p>;
// // //     }

// // //     return (
// // //         <div className="bg-white p-10 rounded-lg shadow-lg">
// // //             <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Available Cars</h2>

// // //             {/* Search and Controls */}
// // //             <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
// // //                 <input
// // //                     type="text"
// // //                     placeholder="Search by Car Number..."
// // //                     value={searchTerm}
// // //                     onChange={(e) => setSearchTerm(e.target.value)}
// // //                     className="px-4 py-2 border border-gray-400 rounded-lg w-full md:w-1/3"
// // //                 />

// // //                 {/* Status Filter - Styled Like a Button */}
// // //                 <div className="relative w-full md:w-1/4">
// // //                     <select
// // //                         value={statusFilter}
// // //                         onChange={(e) => setStatusFilter(e.target.value)}
// // //                         className="appearance-none w-full px-4 py-2 bg-indigo-500 text-white rounded-lg cursor-pointer"
// // //                     >
// // //                         <option value="">All Status</option>
// // //                         <option value="Active">Active</option>
// // //                         <option value="Inactive">Inactive</option>
// // //                     </select>
// // //                     {/* Dropdown Icon */}
// // //                     <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
// // //                         ▼
// // //                     </div>
// // //                 </div>

// // //                 {/* Sort Buttons */}
// // //                 <div className="flex gap-4">
// // //                     <button onClick={() => setSortField("taxi_no")} className="px-4 py-2 bg-indigo-500 text-white rounded-lg">Sort by Car No</button>
// // //                     <button onClick={() => setSortField("slot_no")} className="px-4 py-2 bg-indigo-500 text-white rounded-lg">Sort by Slot</button>
// // //                 </div>
// // //             </div>

// // //             {/* Cars Table */}
// // //             <div className="overflow-x-auto">
// // //                 <table className="w-full table-auto border-collapse">
// // //                     <thead className="bg-indigo-500 text-white">
// // //                         <tr>
// // //                             <th className="px-8 py-3 text-left">Car Number</th>
// // //                             <th className="px-8 py-3 text-left">Status</th>
// // //                             <th className="px-8 py-3 text-left">Slot</th>
// // //                             <th className="px-8 py-3 text-left">Actions</th>
// // //                         </tr>
// // //                     </thead>
// // //                     <tbody>
// // //                         {filteredAndSortedCars.length > 0 ? (
// // //                             filteredAndSortedCars.map((car) => (
// // //                                 <tr key={car.taxi_no} className="hover:bg-indigo-100 transition-all">
// // //                                     <td className="border px-8 py-4">{car.taxi_no}</td>
// // //                                     <td className="border px-8 py-4">{car.taxi_status}</td>
// // //                                     <td className="border px-8 py-4">{car.slot_no || "N/A"}</td>
// // //                                     <td className="border px-8 py-4">
// // //                                         <button
// // //                                             onClick={() => handleDelete(car.taxi_no)}
// // //                                             className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
// // //                                         >
// // //                                             Delete
// // //                                         </button>
// // //                                     </td>
// // //                                 </tr>
// // //                             ))
// // //                         ) : (
// // //                             <tr>
// // //                                 <td colSpan="4" className="text-center text-gray-600 py-4">No cars available.</td>
// // //                             </tr>
// // //                         )}
// // //                     </tbody>
// // //                 </table>
// // //             </div>
// // //         </div>
// // //     );
// // // }

// // // export default CarInfo;



// // import React, { useEffect, useState } from "react";
// // import axios from "axios";

// // function CarInfo() {
// //     const [cars, setCars] = useState([]);
// //     const [searchTerm, setSearchTerm] = useState("");
// //     const [statusFilter, setStatusFilter] = useState("");
// //     const [sortField, setSortField] = useState("taxi_no");
// //     const [sortDirection, setSortDirection] = useState("desc"); // Default to descending (latest first)
// //     const [loading, setLoading] = useState(true);
// //     const [error, setError] = useState(null);

// //     useEffect(() => {
// //         fetchCars();
// //     }, []);

// //     const fetchCars = async () => {
// //         try {
// //             const response = await axios.get("http://localhost:3000/api/cars");
// //             setCars(response.data);
// //             setLoading(false);
// //         } catch (error) {
// //             setError("Error fetching car data");
// //             setLoading(false);
// //         }
// //     };

// //     const handleDelete = async (taxi_no) => {
// //         if (window.confirm("Are you sure you want to delete this car?")) {
// //             try {
// //                 await axios.delete(`http://localhost:3000/api/cars/${taxi_no}`);
// //                 fetchCars();
// //             } catch (error) {
// //                 alert("Failed to delete car.");
// //             }
// //         }
// //     };

// //     // Toggle sort direction when clicking the same sort field
// //     const handleSort = (field) => {
// //         if (sortField === field) {
// //             setSortDirection(sortDirection === "asc" ? "desc" : "asc");
// //         } else {
// //             setSortField(field);
// //             // Default directions based on field
// //             if (field === "taxi_no") {
// //                 setSortDirection("desc"); // Latest taxi numbers first
// //             } else if (field === "slot_no") {
// //                 setSortDirection("asc"); // Slot 1 first, then 2, 3, 4
// //             }
// //         }
// //     };

// //     // Filter cars based on search and status filter
// //     const filteredCars = cars.filter((car) => {
// //         // Case-insensitive search for taxi number
// //         const matchesSearch = searchTerm === "" || 
// //             (car.taxi_no && car.taxi_no.toLowerCase().includes(searchTerm.toLowerCase()));
        
// //         // Filter by status - only show cars with matching status
// //         const carStatus = (car.taxi_status || "").toLowerCase();
// //         const filterStatus = statusFilter.toLowerCase();
// //         const matchesStatus = statusFilter === "" || carStatus === filterStatus;
        
// //         return matchesSearch && matchesStatus;
// //     });

// //     // Sort the filtered cars
// //     const sortedCars = [...filteredCars].sort((a, b) => {
// //         // First, prioritize search matches if search term exists
// //         if (searchTerm) {
// //             const aStartsWithSearch = a.taxi_no?.toLowerCase().startsWith(searchTerm.toLowerCase());
// //             const bStartsWithSearch = b.taxi_no?.toLowerCase().startsWith(searchTerm.toLowerCase());
            
// //             if (aStartsWithSearch && !bStartsWithSearch) return -1;
// //             if (!aStartsWithSearch && bStartsWithSearch) return 1;
            
// //             const aIncludesSearch = a.taxi_no?.toLowerCase().includes(searchTerm.toLowerCase());
// //             const bIncludesSearch = b.taxi_no?.toLowerCase().includes(searchTerm.toLowerCase());
            
// //             if (aIncludesSearch && !bIncludesSearch) return -1;
// //             if (!aIncludesSearch && bIncludesSearch) return 1;
// //         }

// //         // Then sort by the selected field
// //         if (sortField === "slot_no") {
// //             // Handle numerical sorting for slot numbers
// //             const aSlot = parseInt(a.slot_no) || 0;
// //             const bSlot = parseInt(b.slot_no) || 0;
            
// //             return sortDirection === "asc" 
// //                 ? aSlot - bSlot 
// //                 : bSlot - aSlot;
// //         } else if (sortField === "taxi_status") {
// //             // Active first or inactive first based on sort direction
// //             const aStatus = (a.taxi_status || "").toLowerCase();
// //             const bStatus = (b.taxi_status || "").toLowerCase();
                        
// //             if (sortDirection === "asc") {
// //                 return aStatus.localeCompare(bStatus); // "active" comes before "inactive"
// //             } else {
// //                 return bStatus.localeCompare(aStatus); // "inactive" comes before "active"
// //             }
// //         } else {
// //             // Default string comparison for taxi_no (likely to be alphanumeric)
// //             // Extract numerical part for better sorting if taxi numbers are like "TAXI001"
// //             const aNumMatch = a.taxi_no?.match(/\d+$/);
// //             const bNumMatch = b.taxi_no?.match(/\d+$/);
            
// //             if (aNumMatch && bNumMatch) {
// //                 const aNum = parseInt(aNumMatch[0]);
// //                 const bNum = parseInt(bNumMatch[0]);
                
// //                 return sortDirection === "asc" 
// //                     ? aNum - bNum 
// //                     : bNum - aNum;
// //             }
            
// //             // Fallback to string comparison
// //             return sortDirection === "asc" 
// //                 ? a.taxi_no.localeCompare(b.taxi_no) 
// //                 : b.taxi_no.localeCompare(a.taxi_no);
// //         }
// //     });

// //     if (loading) return <p>Loading...</p>;
// //     if (error) return <p>{error}</p>;

// //     return (
// //         <div className="bg-white p-10 rounded-lg shadow-lg">
// //             <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Available Cars</h2>

// //             <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
// //                 <input
// //                     type="text"
// //                     placeholder="Search by Car Number..."
// //                     value={searchTerm}
// //                     onChange={(e) => setSearchTerm(e.target.value)}
// //                     className="px-4 py-2 border border-gray-400 rounded-lg w-full md:w-1/3"
// //                 />

// //                 <div className="relative w-full md:w-1/4">
// //                     <select
// //                         value={statusFilter}
// //                         onChange={(e) => setStatusFilter(e.target.value)}
// //                         className="appearance-none w-full px-4 py-2 bg-indigo-500 text-white rounded-lg cursor-pointer"
// //                     >
// //                         <option value="">All Status</option>
// //                         <option value="active">Active</option>
// //                         <option value="inactive">Inactive</option>
// //                     </select>
// //                     <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
// //                         ▼
// //                     </div>
// //                 </div>

// //                 <div className="flex gap-4">
// //                     <button 
// //                         onClick={() => handleSort("taxi_no")} 
// //                         className={`px-4 py-2 ${sortField === "taxi_no" ? "bg-indigo-700" : "bg-indigo-500"} text-white rounded-lg flex items-center gap-1`}
// //                     >
// //                         Sort by Car No
// //                         {sortField === "taxi_no" && (
// //                             <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
// //                         )}
// //                     </button>
// //                     <button 
// //                         onClick={() => handleSort("slot_no")} 
// //                         className={`px-4 py-2 ${sortField === "slot_no" ? "bg-indigo-700" : "bg-indigo-500"} text-white rounded-lg flex items-center gap-1`}
// //                     >
// //                         Sort by Slot
// //                         {sortField === "slot_no" && (
// //                             <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
// //                         )}
// //                     </button>
// //                     <button 
// //                         onClick={() => handleSort("taxi_status")} 
// //                         className={`px-4 py-2 ${sortField === "taxi_status" ? "bg-indigo-700" : "bg-indigo-500"} text-white rounded-lg flex items-center gap-1`}
// //                     >
// //                         Sort by Status
// //                         {sortField === "taxi_status" && (
// //                             <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
// //                         )}
// //                     </button>
// //                 </div>
// //             </div>

// //             <div className="overflow-x-auto">
// //                 <table className="w-full table-auto border-collapse">
// //                     <thead className="bg-indigo-500 text-white">
// //                         <tr>
// //                             <th className="px-8 py-3 text-left">Car Number</th>
// //                             <th className="px-8 py-3 text-left">Status</th>
// //                             <th className="px-8 py-3 text-left">Slot</th>
// //                             <th className="px-8 py-3 text-left">Advertiser</th>
// //                             <th className="px-8 py-3 text-left">Actions</th>
// //                         </tr>
// //                     </thead>
// //                     <tbody>
// //                         {sortedCars.length > 0 ? (
// //                             sortedCars.map((car) => (
// //                                 <tr key={car.taxi_no} className="hover:bg-indigo-100 transition-all">
// //                                     <td className="border px-8 py-4">{car.taxi_no}</td>
// //                                     <td className="border px-8 py-4">
// //                                         <span className={`px-2 py-1 rounded ${car.taxi_status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
// //                                             {car.taxi_status || "N/A"}
// //                                         </span>
// //                                     </td>
// //                                     <td className="border px-8 py-4">{car.slot_no || "N/A"}</td>
// //                                     <td className="border px-8 py-4">{car.advertiser_name || "N/A"}</td>
// //                                     <td className="border px-8 py-4">
// //                                         <button
// //                                             onClick={() => handleDelete(car.taxi_no)}
// //                                             className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
// //                                         >
// //                                             Delete
// //                                         </button>
// //                                     </td>
// //                                 </tr>
// //                             ))
// //                         ) : (
// //                             <tr>
// //                                 <td colSpan="5" className="text-center text-gray-600 py-4">No cars available with current filters.</td>
// //                             </tr>
// //                         )}
// //                     </tbody>
// //                 </table>
// //             </div>
            
// //             <div className="mt-4 text-gray-600">
// //                 <p>Total cars: {cars.length}</p>
// //                 <p>Filtered cars: {sortedCars.length}</p>
// //                 {statusFilter && (
// //                     <p>Showing {statusFilter.toLowerCase()} cars</p>
// //                 )}
// //             </div>
// //         </div>
// //     );
// // }

// // export default CarInfo;

//////////////


import React, { useEffect, useState } from "react";
import axios from "axios";

function CarInfo() {
    // Original data from database
    const [allCars, setAllCars] = useState([]);
    
    // Data after filtering and sorting - what is displayed
    const [displayedCars, setDisplayedCars] = useState([]);
    
    // Filter and sort states
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [sortType, setSortType] = useState("");
    
    // UI states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch data initially
    useEffect(() => {
        fetchCars();
    }, []);

    // Function to get cars from backend
    const fetchCars = async () => {
        try {
            setLoading(true);
            const response = await axios.get("http://localhost:3000/api/cars");
            const carsData = response.data;
            
            setAllCars(carsData);
            setDisplayedCars(carsData); // Initial display is all cars
            setLoading(false);
        } catch (err) {
            console.error("Error fetching car data:", err);
            setError("Failed to load car data");
            setLoading(false);
        }
    };

    // Handle car deletion
    const handleDelete = async (taxi_no) => {
        if (window.confirm(`Are you sure you want to delete car ${taxi_no}?`)) {
            try {
                await axios.delete(`http://localhost:3000/api/cars/${taxi_no}`);
                alert("Car deleted successfully");
                fetchCars(); // Refresh data after deletion
            } catch (err) {
                console.error("Error deleting car:", err);
                alert("Failed to delete car");
            }
        }
    };

    // SEARCH HANDLER
    const handleSearch = () => {
        if (searchTerm.trim() === "") {
            // If search term is empty, just apply other filters
            applyFilters(allCars, statusFilter, sortType);
        } else {
            // Filter by search term
            const searchResults = allCars.filter(car => 
                car.taxi_no?.toLowerCase().includes(searchTerm.toLowerCase())
            );
            
            // Apply any other active filters to these results
            applyFilters(searchResults, statusFilter, sortType);
        }
    };

    // STATUS FILTER HANDLER
    const handleStatusFilter = (status) => {
        setStatusFilter(status);
        
        // Start with either all cars or current search results
        let baseData = searchTerm ? 
            allCars.filter(car => car.taxi_no?.toLowerCase().includes(searchTerm.toLowerCase())) : 
            allCars;
            
        // Apply the new status filter
        applyFilters(baseData, status, sortType);
    };

    // SORT HANDLER
    const handleSort = (type) => {
        setSortType(type);
        
        // Apply sort to current displayed cars
        let toSort = [...displayedCars];
        applySort(toSort, type);
        setDisplayedCars(toSort);
    };

    // CLEAR ALL FILTERS
    const clearAll = () => {
        setSearchTerm("");
        setStatusFilter("");
        setSortType("");
        setDisplayedCars(allCars);
    };

    // Core filtering function
    const applyFilters = (data, status, sort) => {
        let results = [...data];
        
        // Apply status filter if active
        if (status !== "") {
            results = results.filter(car => 
                (car.taxi_status || "").toLowerCase() === status.toLowerCase()
            );
        }
        
        // Apply sort if active
        if (sort !== "") {
            applySort(results, sort);
        }
        
        setDisplayedCars(results);
    };

    // Core sorting function
    const applySort = (data, type) => {
        if (type === "latest") {
            // Sort by taxi number (latest first)
            data.sort((a, b) => {
                const aNum = parseInt(a.taxi_no?.replace(/\D/g, '')) || 0;
                const bNum = parseInt(b.taxi_no?.replace(/\D/g, '')) || 0;
                return bNum - aNum;  // Descending order
            });
        } else if (type === "slot") {
            // Sort by slot number
            data.sort((a, b) => {
                const aSlot = parseInt(a.slot_no) || 999; // Put empty slots at the end
                const bSlot = parseInt(b.slot_no) || 999;
                return aSlot - bSlot;  // Ascending order
            });
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="text-2xl font-semibold text-indigo-600">Loading car data...</div>
        </div>
    );

    if (error) return (
        <div className="bg-red-100 p-4 rounded-lg border border-red-300 text-red-800">
            <p className="font-semibold">{error}</p>
            <button 
                onClick={fetchCars}
                className="mt-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
                Retry
            </button>
        </div>
    );

    return (
        <div className="bg-white p-6 md:p-10 rounded-lg shadow-lg">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center drop-shadow-md">Taxi Management</h2>

            {/* SEARCH AND FILTER CONTROLS */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
                {/* SEARCH BAR */}
                <div className="flex w-full md:w-1/2 gap-2">
                    <input
                        type="text"
                        placeholder="Search by taxi number..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="px-4 py-2 border border-gray-400 rounded-lg flex-grow"
                    />
                    <button 
                        onClick={handleSearch}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                        Search
                    </button>
                </div>

                {/* STATUS FILTER */}
                <div className="flex gap-2 w-full md:w-auto">
                    <button 
                        onClick={() => handleStatusFilter("")}
                        className={`px-4 py-2 rounded-lg border ${
                            statusFilter === "" ? 
                            "bg-indigo-600 text-white" : 
                            "bg-white text-indigo-600 border-indigo-600"
                        }`}
                    >
                        All
                    </button>
                    <button 
                        onClick={() => handleStatusFilter("active")}
                        className={`px-4 py-2 rounded-lg border ${
                            statusFilter === "active" ? 
                            "bg-green-600 text-white" : 
                            "bg-white text-green-600 border-green-600"
                        }`}
                    >
                        Active
                    </button>
                    <button 
                        onClick={() => handleStatusFilter("inactive")}
                        className={`px-4 py-2 rounded-lg border ${
                            statusFilter === "inactive" ? 
                            "bg-red-600 text-white" : 
                            "bg-white text-red-600 border-red-600"
                        }`}
                    >
                        Inactive
                    </button>
                </div>
            </div>

            {/* SORT CONTROLS */}
            <div className="flex justify-between mb-6">
                <div className="flex gap-2">
                    <button 
                        onClick={() => handleSort("latest")}
                        className={`px-4 py-2 rounded-lg ${
                            sortType === "latest" ? 
                            "bg-indigo-700 text-white" : 
                            "bg-indigo-500 text-white"
                        }`}
                    >
                        Sort by Latest
                    </button>
                    <button 
                        onClick={() => handleSort("slot")}
                        className={`px-4 py-2 rounded-lg ${
                            sortType === "slot" ? 
                            "bg-indigo-700 text-white" : 
                            "bg-indigo-500 text-white"
                        }`}
                    >
                        Sort by Slot
                    </button>
                </div>

                <button 
                    onClick={clearAll}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                >
                    Clear All
                </button>
            </div>

            {/* FILTER SUMMARY */}
            {(searchTerm || statusFilter || sortType) && (
                <div className="mb-4 p-2 bg-gray-100 rounded-lg text-sm text-gray-700">
                    <span className="font-semibold">Active filters:</span>
                    {searchTerm && <span className="ml-2 inline-block bg-blue-100 px-2 py-1 rounded">Search: "{searchTerm}"</span>}
                    {statusFilter && <span className="ml-2 inline-block bg-green-100 px-2 py-1 rounded">Status: {statusFilter}</span>}
                    {sortType && <span className="ml-2 inline-block bg-indigo-100 px-2 py-1 rounded">Sort: {sortType}</span>}
                </div>
            )}

            {/* CARS TABLE */}
            <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full table-auto">
                    <thead className="bg-indigo-500 text-white">
                        <tr>
                            <th className="px-4 py-3 text-left">Taxi Number</th>
                            <th className="px-4 py-3 text-left">Status</th>
                            <th className="px-4 py-3 text-left">Slot</th>
                            <th className="px-4 py-3 text-left">Advertiser</th>
                            <th className="px-4 py-3 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayedCars.length > 0 ? (
                            displayedCars.map((car) => (
                                <tr key={car.taxi_no} className="hover:bg-indigo-50 transition-all">
                                    <td className="border-b px-4 py-3">{car.taxi_no}</td>
                                    <td className="border-b px-4 py-3">
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                                            car.taxi_status?.toLowerCase() === 'active' 
                                                ? 'bg-green-100 text-green-800' 
                                                : 'bg-red-100 text-red-800'
                                        }`}>
                                            {car.taxi_status || "Inactive"}
                                        </span>
                                    </td>
                                    <td className="border-b px-4 py-3">{car.slot_no || "N/A"}</td>
                                    <td className="border-b px-4 py-3">{car.advertiser_name || "N/A"}</td>
                                    <td className="border-b px-4 py-3">
                                        <button
                                            onClick={() => handleDelete(car.taxi_no)}
                                            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center text-gray-600 py-8">
                                    No taxis found matching your criteria
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            {/* SUMMARY STATS */}
            <div className="mt-4 text-sm text-gray-600 flex justify-between">
                <p>Total taxis: {allCars.length}</p>
                <p>Displayed taxis: {displayedCars.length}</p>
            </div>
        </div>
    );
}

export default CarInfo;