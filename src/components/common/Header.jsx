import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const [hamopen, setHamOpen] = useState(false);
  const hamclick = () => {
    setHamOpen(!hamopen);
    console.log("clicked");
  };

  const navigate = useNavigate();
  const location = useLocation();

  //contact page navigatting
  const handleContactClicked = () => {
    if (location.pathname === "/") {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behaviour: "smooth" });
    } else {
      navigate("/", { state: { scrolltocontact: true } });
    }
  };

  return (
    <div className=" bg-green-800 fixed top-0 left-0 w-full z-50">
      <nav className="flex justify-between items-center px-5 py-4 lg:py-3 text-white  ">
        <div>
          <h1 className="font-serif font-extrabold text-2xl text-green-100">
            Demo DaNies
          </h1>
        </div>
        <div
          className={`flex flex-col gap-5 absolute top-20 left-0 bg-green-800 w-full p-5 
  md:static md:flex md:flex-row md:gap-7 md:p-0 md:bg-transparent  md:justify-center
  ${hamopen ? "block" : "hidden"} md:block`}
        >
          <Link to="/" className="text-center">
            <button className=" hover:bg-green-600 px-5 rounded-md">
              Home
            </button>
          </Link>
          <Link to="/Listings" className="text-center">
            <button className=" hover:bg-green-600 px-5 rounded-md">
              Browsing
            </button>
          </Link>

          <button
            onClick={handleContactClicked}
            className=" hover:bg-green-600 px-5 rounded-md"
          >
            Contact
          </button>
        </div>
        <div className="flex gap-5">
          <button className="hover:bg-green-600 px-5 rounded-md">
            Demo Log In
          </button>
          <button className=" hover:bg-green-600 px-5 rounded-md">
            Demo Register
          </button>
        </div>
        <div className="md:hidden hover:bg-green-600 px-4 py-1 rounded-md">
          <button onClick={hamclick}>
            <GiHamburgerMenu />
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Header;
