import Image from "next/image";
import Link from "next/link";
import Searchbar from "@/app/compnents/header/searchbar";
import Navbar from "@/app/compnents/header/navbar";

const Header = ({placeholder}: {placeholder?: string}) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 py-5">
      <div className="container grid grid-cols-3 relative">
        <Link href="/" className="relative flex items-center h-10">
          <Image
            src="/logo-img.png"
            alt="Airbnb"
            fill
            className="object-contain absolute object-left"
          />
        </Link>
        <Searchbar placeholder={placeholder}/>
        <Navbar />
      </div>
    </header>
  );
};

export default Header;
