import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage, FancyTextGenerator, TinyTextGenerator, VaporwaveTextGenerator, GlitchTextGenerator } from "./components";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/FancyTextGenerator" element={<FancyTextGenerator />} />
          <Route path="/TinyTextGenerator" element={<TinyTextGenerator />} />
          <Route path="/VaporwaveTextGenerator" element={<VaporwaveTextGenerator />} />
          <Route path="/GlitchTextGenerator" element={<GlitchTextGenerator />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;