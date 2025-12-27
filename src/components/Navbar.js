//Navbar
function Navbar() {
  return (
    <div className="navbar">
      {/* Section 1 - Logo */}
      <div className="navbar__section1">
        <h1 className="navbar__section1__title">Udemy</h1>
      </div>

      {/* Section 2 - Search Box */}
      <div className="navbar__section2">
        <i className="fa-solid fa-magnifying-glass"></i>
        <input
          type="text"
          placeholder="Search for anything here Business, Art, Tech..."
        />
      </div>

      {/* Section 3 - Menu */}
      <div className="navbar__section3">
        <p>Courses</p>

        <div className="mylearning">
          <p>My Learning</p>
          <div className="my_learning__popup">
            <p>You didn't purchase anything yet!</p>
          </div>
        </div>

        <i className="fa-solid fa-cart-shopping"></i>
        <i className="fa-solid fa-bell"></i>
        <i className="fa-solid fa-user"></i>
      </div>
    </div>
  );
}

export default Navbar