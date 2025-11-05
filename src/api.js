const BASE_URL = "https://restcountries.com/v3.1";
const FIELDS =
  "name,flags,region,capital,population,subregion,currencies,topLevelDomain,languages,cca3";

export const fetchAllCountries = async () => {
  try {
    const res = await fetch(`${BASE_URL}/all?fields=${FIELDS}`);
    if (!res.ok) throw new Error("Failed to fetch countries");
    return await res.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
};
