import { useState} from 'react'
import ScrollBar from './ScrollBar/ScrollBar'
import UpcomingMovies from './UpcomingMovies/UpcomingMovies'
import SearchBar from './SearchBar/SearchBar'
import './App.css'


function App() {
  const [results, setResults] = useState([])

  return (
   <>
    <div className="search-bar-container">
      <SearchBar setResults={setResults}/>
    </div>
   <ScrollBar movie={results}/>
   </>
  )
}

export default App
