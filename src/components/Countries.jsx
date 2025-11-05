import React, { useEffect, useState } from "react";
import { fetchAllCountries } from "../api";
import { Link } from "react-router-dom";

const Countries = ({ countries }) => {
  return (
    <div>
      <div className="md:grid sm:grid md:grid-cols-4 sm:grid-cols-2 gap-8 pt-13 md:items-start flex flex-col justify-center items-center">
        {countries.map((country) => (
          <Link
            key={country.cca3}
            to={`/details/${country.cca3}`}
            className="rounded-md shadow-md text-start md:w-[275px]"
          >
            <div className="rounded-xl ">
              <img
                src={country.flags.png}
                alt=""
                className="w-[275px] h-[183px] rounded-t-md"
              />
              <div className="px-[25px] pt-[30px] pb-10 flex flex-col items-start gap-2">
                <h4 className="font-semibold text-[18px] py-3">
                  {country.name.common}
                </h4>

                <p className="text-[14px]" >
                  <b>Population: </b>
                  {country.population.toLocaleString()}
                </p>
                <p className="text-[14px]">
                  <b>Region: </b>
                  {country.region}
                </p>
                <p className="text-[14px]">
                  <b>Capital:</b> {country.capital?.[0]}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Countries;
