import React, { useState } from 'react';
import "./country.css";

const Country = ({country, visitedFunc}) => {
    const name = country.name.common;
    const official = country.name.official;
    const flag = country.flags.flags.png;

    let [visit, setVisit] = useState(false);

    
    
    let countryFunc = () => {
        // alert(`Country Name: ${name}\nOfficial Name: ${official}`);

        visit ? setVisit(false): setVisit(true);
        visitedFunc(name);
    }

    return (
        <div>
            <div className={`singleCountry ${visit && "visited"}`}>
                <h4>Country: {name}</h4>
                <p>Official Name: {official}</p>
                <img className="imageStyle" src={flag} alt={name} />
                <button onClick={countryFunc}>{visit ? "Visited" : "Not Visited"}</button>
            </div>
        </div>
    );
};



export default Country;