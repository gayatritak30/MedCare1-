import React from "react";

const doctors = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    specialization: "Cardiologist",
    experience: "12+ years",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "Dr. Aman Verma",
    specialization: "Neurologist",
    experience: "10+ years",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    name: "Dr. Meera Reddy",
    specialization: "Pediatrician",
    experience: "8+ years",
    image: "https://randomuser.me/api/portraits/women/47.jpg",
  },
  {
    id: 4,
    name: "Dr. Rajiv Khanna",
    specialization: "Orthopedic Surgeon",
    experience: "15+ years",
    image: "https://randomuser.me/api/portraits/men/40.jpg",
  },
];



const DoctorList = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Our Expert Doctors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doc) => (
            <div key={doc.id} className="bg-white rounded-lg shadow-lg p-6 text-center">
              <img
                src={doc.image}
                alt={doc.name}
                className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold">{doc.name}</h3>
              <p className="text-blue-600 font-medium">{doc.specialization}</p>
              <p className="text-sm text-gray-500 mt-1">{doc.experience} of experience</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorList;
