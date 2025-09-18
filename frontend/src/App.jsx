import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard.jsx';
import ContentList from './pages/ContentList.jsx';
import CreateContent from './pages/CreateContent.jsx';
import EditContent from './pages/EditContent.jsx';

function App() {
  return (
    <Router>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 md:ml-64">
          <main className="bg-gray-100 min-h-[calc(100vh-96px)]">
            <Routes>
              <Route
                path="/"
                element={
                  <div className="container mx-auto p-6 text-center">
                    <h1 className="text-4xl font-bold mb-4">CMS</h1>
                    <p className="text-lg mb-6">Welcome to the Content Management System.</p>
                    <Link to="/dashboard" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                      Go to Dashboard
                    </Link>
                  </div>
                }
              />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/content" element={<ContentList />} />
              <Route path="/content/create" element={<CreateContent />} />
              <Route path="/content/edit/:id" element={<EditContent />} />
              <Route
                path="/contact"
                element={
                  <div className="container mx-auto p-6">
                    <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
                    <p className="text-lg">Reach out at <a href="mailto:support@merncms.com" className="text-blue-500 hover:underline">support@merncms.com</a></p>
                  </div>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;