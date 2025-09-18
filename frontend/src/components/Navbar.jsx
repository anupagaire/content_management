import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">MERN CMS</Link>
        <div className="space-x-4">
          <Link to="/dashboard" className="hover:text-gray-300">Dashboard</Link>
          <Link to="/content" className="hover:text-gray-300">Manage Content</Link>
          <Link to="/content/create" className="hover:text-gray-300">Create Content</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;