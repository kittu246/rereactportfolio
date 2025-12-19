import React from "react";

const Navbar =()=>{

    return(
        <nav className="bg-black text-white w-100  p-2.5 flex flex-col items-center ">
        <h1 className="font-bold text-2xl">Kritika Burman</h1>
        <div className=" navLinks mt-2 ">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
            <a href="#">Skills</a>
            <a href="#">Qualification</a>
        </div>
        </nav>
    )

}

export default Navbar;