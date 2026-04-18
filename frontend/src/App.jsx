import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import "./App.css";
import { Toaster } from "sonner";
import Movies from "./pages/Movies";

function App() {
  return (
    <>
    <Toaster position="top-right" richColors />
      <Routes>
        <Route path="/" element={<SignUp/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/movies" element={<Movies />} />
      </Routes>
      </>
    
  );
}

export default App;