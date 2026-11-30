import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./page/home";

 






export default function App() {
  return (
    <>
      <Navbar />
      <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home/>} />
        <Route path="navbar" element={<Navbar/>} />

        
        

        
        



      </Routes>
      </BrowserRouter>

      
    </>
  );
}