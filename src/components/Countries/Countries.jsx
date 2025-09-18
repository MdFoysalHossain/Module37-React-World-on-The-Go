import React, { use, useState } from 'react';
import Country from '../Country/Country';
import "./Countries.css"

const Countries = ({promisedCountries}) => {
    let {countries} = use(promisedCountries);
    let [visitCount, setVisitCount] = useState([])

    function visitedFunc(CountryName){
        const newVisited = [...visitCount, CountryName];
        setVisitCount(newVisited);
    }

    return (
        <div>
            <h1 className="h1Style">React World Tour. Total Countries: {countries.length}</h1>
            <h2>Visited Countries: {visitCount.length}</h2>
                <br />
            <ol>
                {
                    visitCount.map(element => <li>{element}</li>)
                }
            </ol>
            <br />
            <div className="countriesStyle">
                {
                    countries.map(country => <Country visitedFunc={visitedFunc} key={country.name.common} country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;