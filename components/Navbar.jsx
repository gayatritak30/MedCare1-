import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-4 bg-blue-600 text-white">
      <h1 className="text-xl font-bold">🏥 MedCare Hospital</h1>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/appointments">Book Appointment</Link>
        <Link to="/myappointments">My Appointments</Link>
        <Link to="/doctors">Doctors</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/contact" className="hover:text-blue-600">Contact</Link>

      </div>
    </nav>
  );
};

export default Navbar;
