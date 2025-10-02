import MainLayout from "../layout/MainLayout";
import CustomButton from "../components/Button";
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <MainLayout>
      <div className="grid grid-cols-2">
        <div className="py-24 px-10">
          <h1 className="text-5xl text-white font-semibold">
            Optimizing Random Forest <br />
            for <span className="text-[#643B9A]"> Loan Risk Prediction </span>
            <br /> with XGBoost and Bayesian Tuning
          </h1>
          <div className="flex flex-row gap-5 mt-5">
            <CustomButton variant="primary" className="w-[200px]">
              <Link to="/get-started">Get Started</Link>
            </CustomButton>
            <CustomButton variant="secondary" className="w-[200px]">
              <Link to="/how-it-works">Learn More</Link>
            </CustomButton>
          </div>
        </div>
        <div className="py-10 px-10">
          <div className="grid grid-cols-1 gap-3 w-full p-6 h-full bg-[#D9D9D9] opacity-20 rounded-2xl">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#643B9A] opacity-20 min-h-[70px] border rounded-tl-2xl animate-pulse" />
              <div className="bg-[#643B9A] opacity-20 min-h-[70px] border rounded-tr-2xl animate-pulse" />
            </div>
            <div className="grid grid-cols-[1fr_2fr_1fr] gap-3">
              <div className="bg-[#643B9A] opacity-20 min-h-[70px] animate-pulse" />
              <div className="bg-[#643B9A] opacity-20 min-h-[70px] animate-pulse" />
              <div className="bg-[#643B9A] opacity-20 min-h-[70px] animate-pulse" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#643B9A] opacity-20 min-h-[70px] animate-pulse" />
              <div className="bg-[#643B9A] opacity-20 min-h-[70px] animate-pulse" />
            </div>
            <div className="grid grid-cols-[1fr_2fr_1fr] gap-3">
              <div className="bg-[#643B9A] opacity-20 min-h-[70px] border rounded-bl-2xl animate-pulse" />
              <div className="bg-[#643B9A] opacity-20 min-h-[70px] animate-pulse" />
              <div className="bg-[#643B9A] opacity-20 min-h-[70px] border rounded-br-2xl animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
