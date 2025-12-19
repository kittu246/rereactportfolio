import React from "react";

const Details =({heading,details})=>{
    return(
        <div className="flex flex-col items-center mt-10">
            <h1 className="font-bold text-4xl text-black mb-5">{heading}</h1>
            <p>{details}</p>
            <hr/>
        </div>
    )

}

export default Details;