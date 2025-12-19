import React from "react";
import Navbar from "./components/Navbar";
import Aboutme from "./components/AboutMe";
import Details from "./components/Details";
import Footer from "./components/Footer";

const App =()=>{

  return(
    <>
   <Navbar/>
   <div className="p-10">
   <Aboutme/>
   <Details heading="Skills" details="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vivamus nec lorem sed nulla posuere malesuada. Integer at magna non metus fermentum bibendum. Curabitur consequat, ligula nec facilisis viverra, lorem arcu interdum turpis, id facilisis ipsum lorem sed nisl. Aenean vehicula, turpis sed feugiat tristique, purus justo convallis odio, sed placerat libero nisl at nunc."/>
   <Details heading="Qualifications" details="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vivamus nec lorem sed nulla posuere malesuada. Integer at magna non metus fermentum bibendum. Curabitur consequat, ligula nec facilisis viverra, lorem arcu interdum turpis, id facilisis ipsum lorem sed nisl. Aenean vehicula, turpis sed feugiat tristique, purus justo convallis odio, sed placerat libero nisl at nunc."/>
   <Details heading="Projects" details="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vivamus nec lorem sed nulla posuere malesuada. Integer at magna non metus fermentum bibendum. Curabitur consequat, ligula nec facilisis viverra, lorem arcu interdum turpis, id facilisis ipsum lorem sed nisl. Aenean vehicula, turpis sed feugiat tristique, purus justo convallis odio, sed placerat libero nisl at nunc."/>
    </div>
    <Footer/>
    </>
  )
}

export default App;