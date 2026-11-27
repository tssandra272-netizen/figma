import Home from "./page/home";

 






export default function App() {
  return (
    <>
      <Navbar />
      <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home/>} />
        
        



      </Routes>
      </BrowserRouter>

      
    </>
  );
}