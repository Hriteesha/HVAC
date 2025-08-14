import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-purple-600">HVAC</h1>
      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/book-technician">Book Technician</Link>
        <Link to="/subscriptions">Subscriptions</Link>
        <Link to="/appointments">Appointments</Link>
        <Link to="/payments">Payments</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}
