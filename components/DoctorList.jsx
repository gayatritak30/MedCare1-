import React from "react";

const doctors = [
  { name: "Dr. Asha Patil", specialty: "Cardiologist" },
  { name: "Dr. Ramesh Iyer", specialty: "Neurologist" },
  { name: "Dr. Seema Rao", specialty: "Pediatrician" },
];

const DoctorList = () => {
  return (
    <div className="py-10 bg-gray-100 dark:bg-gray-900">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-white">Our Doctors</h2>
      <div className="flex justify-center gap-6 flex-wrap">
        {doctors.map((doc, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-5 w-64 text-center">
            <img src={`https://i.pravatar.cc/150?img=${i + 20}`} alt={doc.name} className="w-24 h-24 mx-auto rounded-full mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 dark:text-white">{doc.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-300">{doc.specialty}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorList;
