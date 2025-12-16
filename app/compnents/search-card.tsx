import Image from "next/image";
import { HeartIcon } from "@heroicons/react/outline";
import { StarIcon } from "@heroicons/react/solid";
import { SearchItem } from "../types";

type searchCardProps = Omit<SearchItem, "long" | "lat">;
const SearchCard = ({
  title,
  description,
  img,
  total,
  price,
  star,
  location,
}: searchCardProps) => {
  return (
    <div className="flex py-2 px-2 cursor-pointer pr-4 hover:opacity-80 hover:shadow-lg hover:scale-95 transition duration-200 ease-out rounded-2xl shadow-lg ">
      <div className="relative h-24 w-40 md:h-52 md:w-80 shrink-0">
        <Image
          src={img}
          fill
          className="rounded-2xl object-cover"
          alt="Listing-Card"
        />
      </div>
      <div className="flex flex-col grow pl-5">
        <div className="flex justify-between">
          <p>{location}</p>
          <HeartIcon className="h-7 cursor-pointer" />
        </div>
        <h4 className="text-2xl font-semibold">{title}</h4>
        <p className="pt-2 text-sm text-gray-500 grow">{description}</p>
        <div className="flex justify-between items-end pt-5">
          <p className="flex items-center">
            <StarIcon className="h-5 text-red-400" />
            {star}
          </p>
          <div>
            <p className="text-lg lg:text-2xl font-semibold pb-2">{price}</p>
            <p className="text-right font-extralight text-red-400 ">{total}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchCard;
