import { useState,useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { API_KEY } from "../constands/constands"
import instance from "../axios"

import "./SearchBar.css";

function SearchBar({ setResults }){
  const [input, setInput] = useState([]);
  const [data, setData] = useState([]);

  useEffect(() => {
    instance.get(`https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`)
      .then((response) => {
        setResults(response.data.results);
        setData(response.data.results)
      })
      .catch((err) => console.error(err));
  }, []);

  const fetchData = (value) => {
    instance.get(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${value}`)
    .then((response)=>{
        const movies = response.data.results
        const results = movies.filter((movie) =>
        movie.title.toLowerCase().includes(value.toLowerCase())  // ✅ filter safely
      );
      setResults(results);
      console.log(results)
    }).catch((err) => console.error(err));
    setResults(results);
    console.log(results)
   }      

  
  const handleChange = (value) => {
    setInput(value);
    if (value.trim() === "") {
      // if input is empty -> show all movies
      setResults(data);
    } else {

    fetchData(value);
  };
  }
  /*<div className="input-wrapper">
      <FaSearch id="search-icon" />
      <input
        placeholder="Type to search..."
        value={input}
        onChange={(e) => handleChange(e.target.value)}
      />
    </div>*/
  return (
   <div className="container">
    <h1 style={{textAlign:'center',fontWeight:"700",marginBottom:'3rem'}}>Find Your Favorite Movies Here</h1>
    <h1></h1>
    <form className="d-flex">
      <input className="form-control me-2" type="search" value={input}
        onChange={(e) => handleChange(e.target.value)} placeholder="Search for movies..." aria-label="Search"/>
    </form>
   </div>

  );
};

export default SearchBar