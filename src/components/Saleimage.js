//header sales Image

//image 
import saleImage from "../assets/images/sale_image1.webp"
function SaleImage(){
  return(
    <div className="sale-image">
        <img src={saleImage} alt="sale_image1"></img>
        <div className="sale_image__offer">
            <h2>Udemy Flat sale!!</h2>
            <p>Get the expert training for 799 INR and get the lifetime access along with Lifetime support</p>
        </div>
    </div>
  )
}

export default SaleImage


