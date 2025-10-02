import MainLayout from "../layout/MainLayout";
import { featuresData } from "../data/FeaturesData";
export default function Features() {
  return (
    <MainLayout>
      <div className="w-full text-center">
        <h1 className="text-white font-bold text-6xl">
          Powerful Features for
          <span className="text-[#643B9A]"> Smart Lending</span>
        </h1>
        <p className="text-white tracking-widest text-lg mt-2">
          Our AI-driven platform provides comprehensive tools to revolutionize
          your loan risk assessment process
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 mt-10 px-20 pb-20">
          {featuresData.map((features) => (
            <div className="bg-[#14142D] p-5 rounded-lg min-h-64">
              <div className="flex justify-between text-white">
                {features.icon}
                <div className="border p-1 px-4 rounded-md border-[#643B9A] bg-[#885fbd33] ">
                  <p>{features.category}</p>
                </div>
              </div>

              <h1 className="text-white mt-2 text-start text-lg ">
                {features.title}
              </h1>
              <p className="text-white mt-2 text-justify">
                {features.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
