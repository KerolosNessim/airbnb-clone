"use client";
import { SearchIcon, UserIcon } from "@heroicons/react/solid";
import Link from "next/link";
import { useState } from "react";
import { DateRangePicker, RangeKeyDict } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
const Searchbar = ({placeholder}: {placeholder?: string}) => {
  const [input, setInput] = useState<string>("");
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [guests, setGuests] = useState<number>(1);
  const selectionRange = {
    startDate,
    endDate,
    key: "selection",
  };
  const handleSelect = (ranges: RangeKeyDict) => {
    setStartDate(ranges?.selection?.startDate as Date);
    setEndDate(ranges?.selection?.endDate as Date);
  };
  return (
    <>
      <div className="flex items-center border-gray-300 md:border-2 rounded-full py-2 md:shadow-sm">
        <input
          type="text"
          placeholder={placeholder||"Where are you going?"}
          className="text-sm text-gray-600 placeholder-gray-400 grow pl-5 bg-transparent outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <SearchIcon className="hidden md:inline-flex h-8 bg-red-400 text-white rounded-full p-2 cursor-pointer md:mx-2" />
      </div>
      {input && (
        <div className=" absolute left-1/2 -translate-x-1/2 top-[110%]">
          <DateRangePicker
            ranges={[selectionRange]}
            minDate={new Date()}
            onChange={handleSelect}
            rangeColors={["#fd5b61"]}
          />
          <div className="flex items-center justify-between p-4 bg-white">
            <h2 className="text-lg font-bold">Number of Guests</h2>
            <div className="flex items-center">
              <UserIcon className="h-5" />
              <input
                type="number"
                min={1}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-12 pl-2 text-lg outline-none"
              />
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-white">
            <Link
              href={{pathname: "/search", search: `?location=${input}&startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}&guests=${guests}`}}
              className="bg-red-400 text-white px-4 py-2 rounded-full"
            >
              Search
            </Link>
            <button className="text-red-400" onClick={() => setInput("")}>Cancel</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Searchbar;
