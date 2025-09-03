import React from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import JobsSection from "./components/JobsSection";

function App() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <SearchBar />
      <JobsSection />
    </div>
  );
}

export default App;
