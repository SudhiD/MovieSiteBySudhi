import { imgURL } from "../constands/constands"
import './ScrollBar.css'

function ScrollBar({movie}) {
    return(
        <div className="container my-4">
                <h2 className="poster card-title text-black my-5">ALL MOVIES</h2>
                <div className="row g-4">
                  {movie? movie.map((img) => (
                    <div key={img.id} className="col-12 col-sm-4 col-md-4 col-lg-2">
                    <div className="card bg-dark text-white p-3 h-80 shadow-sm rounded-3">
                    <img className="card-img-top rounded-3" src={`${imgURL+img.poster_path}`}/>
                    <div className="card-body p-1">
                    <h6 className="card-title text-truncate mb-1">{img? img.title : ""}</h6>  
                       <p className="mb-0 d-flex align-items-center small text-white-50">
                         <img src="./images/favourites.png" alt="star" style={{ width: "16px", height: "16px", marginRight: "5px" }}/>

                        {img.vote_average.toFixed(1)} - {img.original_language.toUpperCase()} - {img.release_date.slice(0,4)}
                        </p>
                      </div>
                    </div>
                    </div>
                  )
                  ) : ""}
                  </div>
              </div>
    )
    
}

export default ScrollBar