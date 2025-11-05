import React, { useEffect, useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { Link } from "react-router-dom";

const EachCountry = ({ code }) => {
  const [country, setCountry] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
        if (!res.ok) throw new Error("Failed to fetch country");
        const data = await res.json();
        setCountry(data[0]);
      } catch (err) {
        console.error("Error fetching country", err);
        setError(err.message);
      }
    };

    if (code) fetchCountry();
  }, [code]);

  if (error) return <p>{error}</p>;
  if (!country) return <p>Loading...</p>;

  const borders = country.borders
    ? country.borders.map((border) => {
        return <p className=" px-6 py-2 shadow-md bg-elements ">{border}</p>;
      })
    : "No border for this country";

  const currencies = country?.currencies
    ? country.currencies[0]
    : "No currency for this country";

  return (
    <div>
      <div className="flex gap-2 items-center shadow-md rounded-md w-[100px] px-3 py-2">
        <IoIosArrowRoundBack />
        <Link to="/">Back</Link>
      </div>

      <div className=" py-10 w-full md:items-center flex md:gap-25 gap-10 flex-col md:flex-row sm:items-start">
        <img
          src={country.flags?.png}
          alt={country.name.common}
          className="sm:w-[550px] sm:h-[366px]"
        />
        <div className="flex flex-col gap-10">
          <div className="flex flex-col items-start text-start md:gap-10 gap-5 w-full ">
            <h1 className="text-2xl font-bold ">{country.name.common}</h1>
            <div className="flex md:flex-row flex-col items-start md:gap-20 gap-10">
              <div className=" flex flex-col items-start gap-2.5 sm:text-[16px] text-[12px] ">
                <p>
                  <b>Population: </b>
                  {country.population?.toLocaleString()}
                </p>
                <p>
                  <b>Region:</b> {country.region}
                </p>
                <p>
                  <b>Sub Region:</b> {country.subregion}
                </p>
                <p>
                  <b>Capital:</b> {country.capital?.[0]}
                </p>
              </div>

              <div className=" flex flex-col items-start gap-2.5 sm:text-[16px] text-[12px] ">
                <p>
                  <b>Top Level Domain:</b>
                  {country.tld}
                </p>
                <p>
                  <b>Currencies:</b>
                  {country.tld?.join(", ")}
                </p>
                <p>
                  <b>Languages:</b>
                  {country.languages[0]}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 mb-5 flex sm:flex-row flex-col sm:items-center gap-2 sm:text-[16px] text-[12px] ">
            <p>
              <b>Border Countries:</b>
            </p>

            <div className="grid sm:grid-cols-4 grid-cols-3 sm:gap-1  gap-3 items-center ">
              {borders}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EachCountry;
