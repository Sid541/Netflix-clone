import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";
import {toast} from "sonner"

const movies = [
  {
    id: 1,
    title: "Stranger Things",
    image: "https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg",
  },
  {
    id: 2,
    title: "Extraction",
    image: "https://image.tmdb.org/t/p/w500/nygOUcBKPHFTbxsYRFZVePqgPK6.jpg",
  },
  {
    id: 3,
    title: "The Witcher",
    image: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
  },
  {
    id: 4,
    title: "Money Heist",
    image: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
  },
  {
    id: 5,
    title: "John Wick",
    image: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
  },
  {
    id: 6,
    title: "Avengers",
    image: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
  },
];

const Movies = () => {

  const navigate = useNavigate();

  const LogoutHandler = async()=>{
    try {
      const res = await axios.get("http://localhost:5000/api/user/logout")
      if(res.data.success){
        navigate("/login");
        toast.success(res.data.message)
      }
      
    } catch (error) {
      console.log("error...",error);
      toast.error(error.response.data.message)
      
    }
  }
  return (
    <div className="bg-black min-h-screen text-white">

      {/* Navbar */}
      <div className="flex justify-between items-center px-10 py-4 bg-black sticky top-0 z-50">
        <h1 className="text-red-600 text-3xl font-bold">NETFLIX</h1>

        <div className="flex gap-6 text-sm mt-2">
          <span className="cursor-pointer hover:text-gray-300">Home</span>
          <span className="cursor-pointer hover:text-gray-300">TV Shows</span>
          <span className="cursor-pointer hover:text-gray-300">Movies</span>
          <span className="cursor-pointer hover:text-gray-300">My List</span>
          <button onClick={LogoutHandler} className="bg-red-600 text-gray-100 font-bold px-2 py-2 border rounded-2xl border-none cursor-pointer hover:bg-red-700">
            Logout
            </button>
        </div>
      </div>

      {/* Hero Banner */}
      <div
        className="h-[60vh] bg-cover bg-center flex items-end p-10"
       style={{
  backgroundImage:
    "url('https://wallpapercave.com/wp/wp4056410.jpg')"
}}
      >
        <div>
          <h1 className="text-5xl font-bold mb-4">Stranger Things</h1>
          <p className="max-w-lg text-gray-300 mb-4">
            When a young boy disappears, his mother, a police chief, and his
            friends must confront terrifying supernatural forces.
          </p>

          <button className="bg-white text-black px-6 py-2 rounded mr-3 font-semibold">
            ▶ Play
          </button>

          <button className="bg-gray-700 px-6 py-2 rounded font-semibold">
            + My List
          </button>
        </div>
      </div>

      {/* Movie Section */}
      <div className="px-10 mt-10">
        <h2 className="text-2xl font-semibold mb-6">Trending Now</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="cursor-pointer transform hover:scale-110 transition duration-300"
            >
              <img
                src={movie.image}
                alt={movie.title}
                className="rounded"
              />
              <p className="mt-2 text-sm">{movie.title}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Movies;