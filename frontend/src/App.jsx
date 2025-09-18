import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import Dashboard from './pages/Dashboard';
import ContentList from './pages/ContentList';
import CreateContent from './pages/CreateContent';
import EditContent from './pages/EditContent';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <div className="flex-1 md:ml-64">
            <main className="bg-gray-100 min-h-[calc(100vh-96px)]">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route
                  path="/"
                  element={
                    <PrivateRoute>
                      <div className="container mx-auto p-6 text-center">
                        <h1 className="text-4xl font-bold mb-4">MERN CMS</h1>
                        <p className="text-lg mb-6">Welcome to the Content Management System.</p>
                        <Link to="/dashboard" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                          Go to Dashboard
                        </Link>
                      </div>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <PrivateRoute>
                      <Dashboard />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/content"
                  element={
                    <PrivateRoute>
                      <ContentList />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/content/create"
                  element={
                    <PrivateRoute>
                      <CreateContent />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/content/edit/:id"
                  element={
                    <PrivateRoute>
                      <EditContent />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <div className="container mx-auto p-6">
                      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
                      <p className="text-lg">
                        Reach out at <a href="mailto:support@merncms.com" className="text-blue-500 hover:underline">support@merncms.com</a>
                      </p>
                    </div>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;