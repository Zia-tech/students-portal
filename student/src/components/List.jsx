import { useEffect, useState } from "react";
export default function List() {
     const [users, setUsers] = useState([]);
    
      useEffect(() => {
        fetchUsers();
      }, []);
    
      const fetchUsers = async () => {
        try {
          const response = await fetch("https://randomuser.me/api/?results=10");
          const data = await response.json();
    
          // ✅ Only set the array of results
          setUsers(data.results);
        } catch (error) {
          console.log("Error:", error);
        }
      };
    return (
        
        <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Student's List
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user, index) => (
        
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <img
                src={user.picture.large}
                alt="profile"
                className="w-14 h-14 rounded-full"
              />
              
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  {user.name.first} {user.name.last}
                </h2>
                <p className="text-gray-500">{user.email}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-gray-600">
                📧 <span className="font-medium">{user.email}</span>
              </p>
              <p className="text-gray-600">
                📞 <span className="font-medium">{user.phone}</span>
              </p>
              <p className="text-gray-600">
                🌍 <span className="font-medium">{user.location.country}</span>
              </p>
            </div>

            <button className="mt-5 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-300 transition">
              View Profile
            </button>
            
          </div>
          
        ))}
      </div>
    </div>
    
    );
  }