import { DollarSign } from "lucide-react";
import CustomButton from "./Button";
import { Link, useLocation } from "react-router-dom";
export default function Navbar() {
  const location = useLocation();
  return (
    <div className="grid grid-cols-2">
      <div className="flex gap-3 items-center px-5 py-5">
        <div className="p-2 bg-[#643B9A] rounded-xl">
          <DollarSign className="h-6 w-6 text-white font-extrabold" />
        </div>

        <p className="text-lg font-bold text-white">LOAN</p>
      </div>
      <div className="flex justify-end text-lg">
        <ul className="flex gap-10 justify-items-center items-center px-5  py-5 text-white">
          <li
            className={` relative inline-block ${
              location.pathname === "/"
                ? "after:w-full"
                : "after:w-0 hover:after:w-full"
            } after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-purple-500 after:transition-all after:duration-300 hover:cursor-pointer`}
          >
            <Link to="/">Home</Link>
          </li>
          <li
            className={` relative inline-block ${
              location.pathname === "/features"
                ? "after:w-full"
                : "after:w-0 hover:after:w-full"
            } after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-purple-500 after:transition-all after:duration-300 hover:cursor-pointer`}
          >
            <Link to="/features">Features</Link>
          </li>
          <li
            className={` relative inline-block ${
              location.pathname === "/how-it-works"
                ? "after:w-full"
                : "after:w-0 hover:after:w-full"
            } after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-purple-500 after:transition-all after:duration-300 hover:cursor-pointer`}
          >
            <Link to="/how-it-works">How it works</Link>
          </li>
          <CustomButton variant="primary">
            <Link to="/contacts">Contacts</Link>
          </CustomButton>
        </ul>
      </div>
    </div>
  );
}
