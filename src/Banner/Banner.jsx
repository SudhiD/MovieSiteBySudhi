import { imgURL } from "../constands/constands"

function Banner({obj}) {
    return(
        <div className="banner" style={{backgroundImage: url(`${imgURL+obj.backdrop_path[0]}`), backgroundSize: 'cover'}}>
            <div className="content">
                <h1 className="title">Movie Name</h1>
                <div ></div>
            </div>
        </div>
    )
}

export default Banner