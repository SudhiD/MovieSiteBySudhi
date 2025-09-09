import { useState,useEffect } from "react"
import { API_KEY,imgURL } from "../constands/constands"
import instance from "../axios"
import './UpcomingMovies.css'

function UpcomingMovies(){
  const [movie, setMovie] = useState([])
    useEffect(() => {
     instance.get(`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`)
      .then((response)=>{
        setMovie(response.data.results)
      })
    },[])

    return(
        <div className="container m-4">
          <h2 className="poster card-title text-black my-2">TOP RATING</h2>
          <div className="g-4">
            <div id="carouselExampleDark" className="carousel carousel-dark slide">
              <div className="carousel-inner">
              {movie? movie.map((img,index) => (
               <div key={img.id} className={`carousel-item ${index===0? "active":""}`} data-bs-interval="2000">
                 <div> 
                 <img src={`${imgURL+img.backdrop_path}`} className=" img d-block w-100" alt="..."/>
                 <div className="carousel-caption d-none d-md-block">
                 <h5>{img? img.title : ""}</h5>
                 <p>
                  <img src="./images/favourites.png" alt="star" style={{ width: "16px", height: "16px", marginRight: "5px" }}/> 
                   {img.vote_average.toFixed(1)} - {img.original_language.toUpperCase()} - {img.release_date.slice(0,4)}
                 </p>
                  <img src={`${imgURL+img.backdrop_path}`} className="rounded float-start" alt="..."/>
                  <img src={`${imgURL+img.backdrop_path}`} className="rounded float-end" alt="..."></img>
                 </div>
                 </div>
                </div>
                )):''}
              </div>
            </div>
              <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
          </div>
         </div> 
                  /*movie? movie.map((img) = (
                    <div key={img.id} className="item m-2 col-6 col-sm-4 col-md-3 col-lg-2">
                    <div className="card bg-dark text-white p-3 h-80 shadow-sm rounded-3">
                    <img className="card-img-top rounded-3" 
                    <div className="card-body p-1">
                    <h6 className="card-title text-truncate mb-1">{img? img.title : ""}</h6>  
                       <p className="my-0 py-1 small text-white-50">
                         <img src="./images/favourites.png" alt="star" style= 
                            {img.vote_average.toFixed(1)}  {img.original_language.toUpperCase()} - {img.release_date.slice(0,4)}
                        </p>
                      </div>
                    </div>
                    </div>
                  )
                  ) : ""*/
    )
}
export default UpcomingMovies