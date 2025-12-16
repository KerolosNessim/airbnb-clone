import Footer from "@/app/compnents/footer";
import Header from "@/app/compnents/header/header";
import { format } from "date-fns";
import { getSearch } from "../utils/api";
import { SearchData } from "../types";
import SearchCard from "../compnents/search-card";
type SearchParams = {
  location: string;
  startDate: string;
  endDate: string;
  guests: string;
};

const SearchResults = async ({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) => {
  const { location, startDate, endDate, guests } = await searchParams;
  let formattedStartDate;
  let formattedEndDate;
  if (startDate && endDate) {
    formattedStartDate = format(new Date(startDate), "dd-MMMM-yyyy");
    formattedEndDate = format(new Date(endDate), "dd-MMMM-yyyy");
  }
  const range = `${formattedStartDate} - ${formattedEndDate}`;
  const filters = [
    "Cancellation Flexibility",
    "Type of Place",
    "Price",
    "Rooms and Beds",
    "More filters",
  ];
  const searchData: SearchData = await getSearch();
  console.log(searchData);
  return (
    <>
      <Header placeholder={`${location} | ${range} | ${guests} guests`} />
      <main>
        <section className="container">
          <div className="pt-14 ">
            <p className="text-xs">
              300+ Stays - {range} - for {guests} guests
            </p>
            <h1 className="text-3xl font-semibold mt-2 mb-6 ">
              Stays in {location}
            </h1>
            <div className="hidden lg:inline-flex mb-5 space-x-3 text-gray-800 whitespace-nowrap">
              {filters.map((filter) => (
                <button type="button" className="filter-btn" key={filter}>
                  {filter}
                </button>
              ))}
            </div>
            <div className="space-y-5">
              {searchData.map((item) => (
                <SearchCard key={item.title} title={item.title} description={item.description} img={item.img} price={item.price} star={item.star} location={item.location} total={item.total} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default SearchResults;
