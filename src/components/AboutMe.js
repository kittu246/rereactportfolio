import React from "react";
import profileImage from "../data/profile_pic.jpg"

const Aboutme =()=>{
return(
    <div className="flex flex-col items-center mt-10">
        <h1  className="font-bold text-4xl text-black ">About Me</h1>
        
        <img
  src={profileImage}
  className="w-[250px] h-[250px] rounded-full object-cover mt-10"
/>
<p className="mt-10">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vivamus nec lorem sed nulla posuere malesuada. Integer at magna non metus fermentum bibendum. Curabitur consequat, ligula nec facilisis viverra, lorem arcu interdum turpis, id facilisis ipsum lorem sed nisl. Aenean vehicula, turpis sed feugiat tristique, purus justo convallis odio, sed placerat libero nisl at nunc.</p>
       
    </div>
)
}

export default Aboutme