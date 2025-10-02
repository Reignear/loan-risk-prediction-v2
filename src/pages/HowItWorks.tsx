import { DatabaseZap } from "lucide-react";
import MainLayout from "../layout/MainLayout";
import { howItWorksData } from "@/data/HowItWorksData";
const HowItWorks = () => {
  return (
    <MainLayout>
      <div className="w-full text-center px-20">
        <h1 className="text-white font-bold text-6xl">
          How Our <span className="text-[#643B9A]"> Model</span> Works
        </h1>
        <p className="text-white tracking-widest text-lg mt-2">
          Discover the four-step process that transforms raw data into
          intelligent lending decisions
        </p>
        <div className="grid grid-cols-1 mt-5 gap-5">
          {howItWorksData.map((data, index) => (
            <div className="bg-[#14142D] w-full min-h-56 rounded-lg p-10 text-white text-start">
              <div className="flex items-center gap-2">
                <div className="p-2 px-4 bg-[#643B9A] rounded-3xl w-fit font-bold">
                  {index + 1 < 10 ? `0${index + 1}` : index + 1}
                </div>

                {data.icon}
                <h1 className="text-2xl font-bold">{data.process}</h1>
              </div>
              <div className="pl-27">
                <p>{data.description}</p>
                <div className="mt-5">
                  <h1 className="font-bold">Key Components:</h1>
                  <div className="grid grid-cols-2 mt-2">
                    {data.components.map((component) => (
                      <p className="">&bull; {component}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default HowItWorks;
