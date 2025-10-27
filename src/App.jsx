import React from "react";
import Layout from "./components/layout/layout";
import TaskManager from "./components/tasks/TaskManager";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ApiDataFetcher from "./components/features/ApiDataFetcher";

// Import your components here
// import Button from './components/Button';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import TaskManager from './components/TaskManager';

function App() {

  return (
    <Router>
      <Layout>
        <div className="fade-in show">
          <Routes>
            <Route path="/" element={<TaskManager />} />
            <Route path="/tasks" element={<TaskManager />} />
            <Route path="/posts" element={<ApiDataFetcher />} />
          </Routes>
        </div>
      </Layout>
    </Router>
  );
}

export default App; 