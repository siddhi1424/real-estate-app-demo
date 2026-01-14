import React from "react";
import Header from "./components/common/Header";
import HomePage from "./components/pages/HomePage";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListingPage from "./components/pages/ListingPage";
import PropertyDetailPage from "./components/pages/PropertyDetailPage";

const App = () => {
  return (
    <div className="px-2   overflow-x-hidden">
      <div>
        <BrowserRouter>
          <Header />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/listings" element={<ListingPage />} />
            <Route path="/property/:id" element={<PropertyDetailPage />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
};

export default App;
