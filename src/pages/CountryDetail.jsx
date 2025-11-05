import React from "react";
import EachCountry from "../components/EachCountry";
import { useParams } from "react-router-dom";

const CountryDetail = () => {
    const { code } = useParams(); 

  return (
    <div className="md:px-20 px-6 pt-16">
      <EachCountry code={code}/>
    </div>
  );
};

export default CountryDetail;
