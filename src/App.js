//Entering what has to rendered
import Navbar  from "./components/Navbar"
import Categories from "./components/Categories"
import SaleImage from "./components/Saleimage"
import Recommended from "./components/Recommended"
import Popular from "./components/Popular"
import Footer from "./components/Footer"
import Topics from "./components/Topics"

function App(){
    return(
    <div>
    <Navbar></Navbar>
    <Categories></Categories>
    <SaleImage></SaleImage>
    <Recommended></Recommended>
    <Topics></Topics>
    <Popular></Popular>
    <Footer></Footer>
  </div>
    )
}

export default App