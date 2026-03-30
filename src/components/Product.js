import one from "../assets/images/perfume1.png"
import two from "../assets/images/perfume1.png"
import three from "../assets/images/perfume1.png"

function Product() {
    return (
        <div className="product">
            <div className="box">
                <img src={one} alt="one"></img>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, quas!</p>
            </div>

            <div className="box">
                <img src={two} alt="two"></img>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, quas!</p>
            </div>

            <div className="box">
                <img src={three} alt="three"></img>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, quas!</p>
            </div>

        </div>

    )
}

export default Product