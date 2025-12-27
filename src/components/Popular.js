//Popular


//Importing Image files
import pythonImage from "../assets/images/python_image.jpg"
import selfDevelopment from "../assets/images/Self_development_image.jpg"
import marketing from "../assets/images/marketing_image.jpg"
import development from "../assets/images/Development_image.jpg"
import salesCourse from "../assets/images/sales_image.jpg"
import stageSpeaking from "../assets/images/stage_speaking_image.jpg"
import psychologyCourse from "../assets/images/psychology_image.jpg"
import businessLaw from "../assets/images/business_law_image.jpg"


function Popular(){
  return(
    <div class="popular">
    <h1 class="popular__title">Most Popular</h1>
    <p class="popular__subtitle">Pick the Best Fit</p>
    <div class="popular__container">
        <div class="course-card">
        <img src={pythonImage} alt="python_image"></img>
        <p>The Complete Python Bootcamp</p>
        <p>Angela Yung</p>
        <p>⭐4.7</p>
        <p>519 <del>1299</del></p>
    </div>

    <div class="course-card">
        <img src={selfDevelopment} alt="Self_development_image"></img>
        <p>The Complete Personal Developement</p>
        <p>James Wheeler</p>
        <p>⭐4.8</p>
        <p>599 <del>1599</del></p>
    </div>

    <div class="course-card">
        <img src={marketing} alt="marketing_image"></img>
        <p>The End to End Digital Marketing</p>
        <p>Sivasankaran G</p>
        <p>⭐4.8</p>
        <p>549  <del>1799</del></p>
    </div>

    <div class="course-card">
        <img src={development} alt="Development_image"></img>
        <p>The Complete salesforce Development</p>
        <p>Antony Clito</p>
        <p>⭐4.9</p>
        <p>579 <del>1499</del></p>
        </div>

        <div class="course-card">
        <img src={salesCourse} alt="sales_image"></img>
        <p>Master sales: Practical Sales strategy</p>
        <p>Alfred Marshal</p>
        <p>⭐4.9</p>
        <p>599 <del>1199</del></p>
        </div>

        <div class="course-card">
        <img src={stageSpeaking} alt="stage_speaking_image"></img>
        <p>Public and Professional stage speaking</p>
        <p>Arthur Wellinton</p>
        <p>⭐4.9</p>
        <p>999 <del>1899</del></p>
        </div>

        <div class="course-card">
        <img src={psychologyCourse} alt="psychology_image"></img>
        <p>Understanding Human Behavior</p>
        <p>Arthur James</p>
        <p>⭐4.1</p>
        <p>799 <del>1799</del></p>
        </div>

        <div class="course-card">
        <img src={businessLaw} alt="business_law_image"></img>
        <p>Basics of Corporate Laws</p>
        <p>Arthur Wellinton</p>
        <p>⭐4.9</p>
        <p>999 <del>1899</del></p>
        </div>
    </div>
</div>

  )
}

export default Popular