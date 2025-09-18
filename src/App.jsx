import { Suspense } from 'react';
import './App.css'
import Countries from './components/Countries/Countries'
import Loading from './components/Default/Loading';



const countriesuApi = "https://openapi.programming-hero.com/api/all";

const countriesPromis = async() => {
  let res = await fetch(countriesuApi);
  return res.json()
}



function App() {
  const promisedCountries = countriesPromis();

  return (
    <>
      <Suspense fallback={<Loading></Loading>}>
        <Countries promisedCountries={promisedCountries}></Countries>
      </Suspense>
    </>
  )
}

export default App
