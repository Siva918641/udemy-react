//Recommended Section

//importing image files 
import pythonImage from "../assets/images/python_image.jpg"
import selfDevelopment from "../assets/images/Self_development_image.jpg"
import marketing from "../assets/images/marketing_image.jpg"
import development from "../assets/images/Development_image.jpg"

function Recommended(){
  return(
    <div className="recomended">
    <h1 className="recomended__title">Recommended For You</h1>
    <p>Pick the best fit for You</p>
    <div className="recomended__container">
    <div className="course-card">
        <img src={pythonImage} alt="python_image"></img>
        <p>The Complete Python Bootcamp</p>
        <p>Angela Yung</p>
        <p>⭐4.7</p>
        <p>519 <del>1299</del></p>
    </div>

    <div className="course-card">
        <img src={selfDevelopment} alt="Self_development"></img>
        <p>The Complete Personal Developement</p>
        <p>James Wheeler</p>
        <p>⭐4.8</p>
        <p>599 <del>1599</del></p>
    </div>

    <div className="course-card">
        <img src={marketing} alt="marketing_image"></img>
        <p>The End to End Digital Marketing Strategy</p>
        <p>Sivasankaran G</p>
        <p>⭐4.8</p>
        <p>549  <del>1799</del></p>
    </div>

    <div className="course-card">
        <img src={development} alt="Development_image"></img>
        <p>The Complete salesforce Development</p>
        <p>Antony Clito</p>
        <p>⭐4.9</p>
        <p>579 <del>1499</del></p>
        </div>
    </div>
</div>
  )
}

export default Recommended