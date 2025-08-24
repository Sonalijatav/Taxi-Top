// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [role, setRole] = useState('advertiser'); // Default role
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post('http://localhost:5000/api/login1', { email, password, role });
//       const { token } = response.data;
      
//       localStorage.setItem('token', token);
//       localStorage.setItem('role', role);
//       console.log(token);
//       console.log(role);
//       // Redirect based on role
//       if (role === 'advertiser') navigate('/advertiser-profile');
//       else if (role === 'driver') navigate('/driver-profile');
//       else if (role === 'admin') navigate('/admin-profile');
//     } catch (error) {
//       console.error('Login failed:', error);
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
//         <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">Login</h2>
        
//         <div className="mb-4">
//           <label className="block text-gray-600 mb-2">Email</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
//             required
//           />
//         </div>

//         <div className="mb-4">
//           <label className="block text-gray-600 mb-2">Password</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
//             required
//           />
//         </div>

//         <div className="mb-6">
//           <label className="block text-gray-600 mb-2">Role</label>
//           <select
//             value={role}
//             onChange={(e) => setRole(e.target.value)}
//             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
//             required
//           >
//             <option value="advertiser">Advertiser</option>
//             <option value="driver">Driver</option>
//             <option value="admin">Admin</option>
//           </select>
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition duration-200"
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Login;
import React, { useState } from 'react';
import AdvertiserProfile from './AdvertiserProfile';
import DriverProfile from './DriverProfile';
import AdminProfile from './AdminProfile';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('advertiser'); 
  const [isAuthenticated, setIsAuthenticated] = useState(false); 
  const [userRole, setUserRole] = useState(null); 

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      if (role === 'admin') {
        
        const response = await axios.post('http://localhost:3000/api/admin-login', { email, password });
        
        if (response.data.message === 'Login successful') {
          console.log('Admin login successful');
          setIsAuthenticated(true);  
          setUserRole('admin');      
        } else {
          console.error('Admin login failed:', response.data.message);
        }
      } else {
        
        const response = await axios.post('http://localhost:3000/api/login1', { email, password, role });
        const { token } = response.data;

        if (token) {
          localStorage.setItem('token', token);
          localStorage.setItem('role', role);
          console.log('Token saved:', token);
          console.log('Role saved:', role);

          setIsAuthenticated(true); 
          setUserRole(role);         
        } else {
          console.error('Login failed: No token received');
        }
      }
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  
  if (isAuthenticated) {
    switch (userRole) {
      case 'advertiser':
        return <AdvertiserProfile />;
      case 'driver':
        return <DriverProfile />;
      case 'admin':
        return <AdminProfile />;
      default:
        return <div>Role not recognized</div>;
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">Login</h2>
        
        <div className="mb-4">
          <label className="block text-gray-600 mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-600 mb-2">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            required
          >
            <option value="advertiser">Advertiser</option>
            <option value="driver">Driver</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition duration-200"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
