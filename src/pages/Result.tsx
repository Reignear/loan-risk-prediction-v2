import { Progress } from "@/components/ui/progress";
import MainLayout from "@/layout/MainLayout";
import { modelData } from "@/data/ModelData";
export default function Result() {
  return (
    <MainLayout>
      <div className=" grid grid-rows-1 justify-items-center ">
        <h1 className="text-white font-bold text-6xl">
          Loan Risk Assesment Result
        </h1>
        <p className="text-white tracking-widest text-lg mt-2">
          Comprehensive loan risk analysis
        </p>
        <div className="w-4/5 min-h-96 text-center mt-10 bg-[#14142D] rounded-lg p-5">
          <div className="min-w-full min-h-full text-center bg-[#3B3B4F]  rounded-lg p-3 grid grid-cols-2 gap-10 px-5">
            <div className="text-white text-lg">
              <h1 className="text-lg font-bold">Random Forest</h1>
              <div className="text-start  mt-5">
                <div className="flex justify-between mb-2">
                  <h1>Risk Percentage</h1>
                  <h1 className="text-end">75%</h1>
                </div>
                <Progress value={75} />
              </div>
              <div className="text-start mt-5">
                <div className="flex justify-between mb-2">
                  <h1>Model Accuracy</h1>
                  <h1 className="text-end">75%</h1>
                </div>
                <Progress value={75} />
              </div>
              <div className="mt-5 text-start">
                <h1 className="text-lg font-bold">Model</h1>
              </div>
              <div className=" text-start text-base">
                <h1>Model: {modelData[1].model}</h1>
                <h1>Version: {modelData[1].version}</h1>
                <h1>Dataset: {modelData[1].dataset}</h1>
                <h1>Size: {modelData[1].datasetSize}</h1>
                <h1>Features: {modelData[1].features}</h1>
                <h1>Updated: {modelData[1].updated}</h1>
                <h1>Validation: {modelData[1].validation}%</h1>
              </div>
            </div>
            <div className="text-white text-lg ">
              <h1 className="text-lg font-bold">
                Optimized Random Forest w/ XGBoost and Bayesian Tuning
              </h1>
              <div className="text-start mt-5">
                <div className="flex justify-between mb-2">
                  <h1>Risk Percentage</h1>
                  <h1 className="text-end">75%</h1>
                </div>
                <Progress value={75} />
              </div>
              <div className="text-start mt-5">
                <div className="flex justify-between mb-2">
                  <h1>Model Accuracy</h1>
                  <h1 className="text-end">75%</h1>
                </div>
                <Progress value={75} />
              </div>
              <div className="mt-5 text-start text-base">
                <h1 className="text-lg font-bold">Model Information</h1>
              </div>
              <div className=" text-start text-base">
                <h1>Model: {modelData[0].model}</h1>
                <h1>Version: {modelData[0].version}</h1>
                <h1>Dataset: {modelData[0].dataset}</h1>
                <h1>Size: {modelData[0].datasetSize}</h1>
                <h1>Features: {modelData[0].features}</h1>
                <h1>Updated: {modelData[0].updated}</h1>
                <h1>Validation: {modelData[0].validation}%</h1>
              </div>
            </div>
          </div>
        </div>
        <div></div>
      </div>
    </MainLayout>
  );
}
