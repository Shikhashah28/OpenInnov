import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import ProblemDetail from './pages/ProblemDetail';
import Login from './pages/Login';
import SignupOrg from './pages/SignupOrg';
import Dashboard from './pages/Dashboard';
import Workspace from './pages/Workspace';
import Archive from './pages/Archive';
import './index.css';

const BackgroundBlobs = () => (
  <>
    <div className="blob blob-1" />
    <div className="blob blob-2" />
    <div className="blob blob-3" />
  </>
);

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="app-container">
          <BackgroundBlobs />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/problem/:id" element={<ProblemDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup-org" element={<SignupOrg />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/workspace/:id" element={<Workspace />} />
            <Route path="/archive" element={<Archive />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
