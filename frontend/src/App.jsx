import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import Dashboard from './pages/Dashboard';
import ContentList from './pages/ContentList';
import CreateContent from './pages/CreateContent';
import EditContent from './pages/EditContent';
import Login from './pages/Login';
import ContentDetail from './pages/ContentDetail';

function App() {
  const ProtectedLayout = ({ children }) => (
    <MainLayout>
      <div className="flex flex-col min-h-screen">
        <div className="flex-1">
          <main className="bg-gray-100 min-h-[calc(100vh-96px)]">{children}</main>
          <Footer />
        </div>
      </div>
    </MainLayout>
  );

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
            <PrivateRoute>
     <ProtectedLayout><Dashboard /> </ProtectedLayout>
  </PrivateRoute>
          }
        />
        <Route path="/dashboard" element={
        <PrivateRoute><ProtectedLayout><Dashboard /></ProtectedLayout> </PrivateRoute>
          }
        />
        <Route path="/content" element={<PrivateRoute>
              <ProtectedLayout><ContentList /></ProtectedLayout> </PrivateRoute>
          }
        />
        <Route path="/content/create"element={
        <PrivateRoute><ProtectedLayout><CreateContent /></ProtectedLayout></PrivateRoute>
          }
        />

  <Route path="/content/:id" element={<PrivateRoute>
      <ProtectedLayout><ContentDetail />  </ProtectedLayout></PrivateRoute>}
            />

        <Route
          path="/content/edit/:id" element={<PrivateRoute>
            <ProtectedLayout> <EditContent /></ProtectedLayout>
            </PrivateRoute>
          }
        />
        <Route path="/contact" element={
           <MainLayout>
              <div className="container mx-auto p-6">
                <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
                <p className="text-lg">
                  Reach out at{' '}
                  <a href="contact@abc.com" className="text-blue-500 hover:underline">
                    support@merncms.com
                  </a>
                </p>
              </div>
            </MainLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;