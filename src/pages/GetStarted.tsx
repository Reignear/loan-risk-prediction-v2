import MainLayout from "../layout/MainLayout";
import CustomButton from "../components/Button";
import { useForm } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  jobData,
  educationData,
  maritalStatusData,
  phoneData,
  loanData,
  housingData,
  defaultData,
  dayData,
  monthData,
  previousOutcomeData,
} from "../data/InputData";

type loanInformation = {
  age: number;
  job: string;
  marital: string;
  education: string;
  phone: string;
  default: string;
  balance: number;
  housing: string;
  loan: string;
  day: string;
  month: string;
  duration: number;
  campaign: number;
  pdays: number;
  previous: number;
  poutcome: string;
};

export default function GetStarted() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<loanInformation>();

  const onSubmit = (data: loanInformation) => {
    console.log(data);
  };

  return (
    <MainLayout className="pb-10">
      <div className="grid grid-rows-1 justify-items-center ">
        <div className="w-full text-center">
          <h1 className="text-white font-bold text-6xl">
            <span className="text-[#643B9A]">Loan</span> Risk Assessment
          </h1>
          <p className="text-white tracking-widest text-lg mt-2">
            Provide your information below to receive an instant AI-powered loan
            risk prediction
          </p>
        </div>
        {/* Demographic Information */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="text-white min-w-6xl rounded-lg bg-[#14142D] p-5 pb-7 mt-5">
            <h1 className="text-lg font-semibold">Financial Information</h1>
            <div className="grid grid-cols-2 gap-5 mt-3">
              <div className="w-full">
                <Label htmlFor="age">
                  Age<span className="text-red-500">*</span>
                </Label>
                <Input
                  {...register("age", { required: true })}
                  type="number"
                  name="age"
                  className="mt-2"
                />
                {errors.age && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
              <div className="w-full">
                <Label htmlFor="marital">
                  Marital<span className="text-red-500">*</span>
                </Label>
                <input
                  type="hidden"
                  {...register("marital", {
                    required: "This field is required",
                  })}
                />
                <Select
                  onValueChange={(value) => {
                    setValue("marital", value, { shouldValidate: true });
                  }}
                >
                  <SelectTrigger className="w-full mt-2" name="marital">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border border-white bg-[#14142D] text-white">
                    <SelectGroup>
                      {maritalStatusData.map((marital) => (
                        <SelectItem key={marital.value} value={marital.value}>
                          {marital.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.marital && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
              <div className="w-full">
                <Label htmlFor="education">
                  Education<span className="text-red-500">*</span>
                </Label>
                <input
                  type="hidden"
                  {...register("education", {
                    required: "This field is required",
                  })}
                />
                <Select
                  onValueChange={(value) => {
                    setValue("education", value, { shouldValidate: true });
                  }}
                >
                  <SelectTrigger className="w-full mt-2" name="education">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border border-white bg-[#14142D] text-white">
                    <SelectGroup>
                      {educationData.map((education) => (
                        <SelectItem
                          key={education.value}
                          value={education.value}
                        >
                          {education.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.education && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
              <div className="w-full">
                <Label htmlFor="job">
                  Job<span className="text-red-500">*</span>
                </Label>
                <input
                  type="hidden"
                  {...register("job", {
                    required: "This field is required",
                  })}
                />
                <Select
                  onValueChange={(value) => {
                    setValue("job", value, { shouldValidate: true });
                  }}
                >
                  <SelectTrigger className="w-full mt-2" name="job">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border border-white bg-[#14142D] text-white">
                    <SelectGroup>
                      {jobData.map((job) => (
                        <SelectItem key={job.value} value={job.value}>
                          {job.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.job && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="text-white min-w-6xl rounded-lg bg-[#14142D] p-5 pb-7 mt-5">
            <h1 className="text-lg font-semibold">Contact Information</h1>
            <div className="grid grid-cols-2 gap-5 mt-3">
              <div className="w-full">
                <Label htmlFor="phone">
                  Phone Number<span className="text-red-500">*</span>
                </Label>
                <input
                  type="hidden"
                  {...register("phone", {
                    required: "This field is required",
                  })}
                />
                <Select
                  onValueChange={(value) =>
                    setValue("phone", value, { shouldValidate: true })
                  }
                >
                  <SelectTrigger className="w-full mt-2" name="education">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border border-white bg-[#14142D] text-white">
                    <SelectGroup>
                      {phoneData.map((phone) => (
                        <SelectItem key={phone.value} value={phone.value}>
                          {phone.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.phone && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Financial Information */}
          <div className="text-white min-w-6xl rounded-lg bg-[#14142D] p-5 pb-7 mt-5">
            <h1 className="text-lg font-semibold">Financial Information</h1>
            <div className="grid grid-cols-2 gap-5 mt-3">
              <div className="w-full">
                <Label htmlFor="balance">
                  Balance<span className="text-red-500">*</span>
                </Label>
                <Input
                  {...register("balance", { required: true })}
                  type="number"
                  name="balance"
                  className="mt-2"
                />
                {errors.balance && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
              <div className="w-full">
                <Label htmlFor="default">
                  Default<span className="text-red-500">*</span>
                </Label>
                <input
                  type="hidden"
                  {...register("default", {
                    required: "This field is required",
                  })}
                />
                <Select
                  onValueChange={(value) =>
                    setValue("default", value, { shouldValidate: true })
                  }
                >
                  <SelectTrigger className="w-full mt-2" name="loan">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border border-white bg-[#14142D] text-white">
                    <SelectGroup>
                      {defaultData.map((defaultItem) => (
                        <SelectItem
                          key={defaultItem.value}
                          value={defaultItem.value}
                        >
                          {defaultItem.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.default && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
              <div className="w-full">
                <Label htmlFor="housing">
                  Housing<span className="text-red-500">*</span>
                </Label>
                <input
                  type="hidden"
                  {...register("housing", {
                    required: "This field is required",
                  })}
                />
                <Select
                  onValueChange={(value) =>
                    setValue("housing", value, { shouldValidate: true })
                  }
                >
                  <SelectTrigger className="w-full mt-2" name="loan">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border border-white bg-[#14142D] text-white">
                    <SelectGroup>
                      {housingData.map((housing) => (
                        <SelectItem key={housing.value} value={housing.value}>
                          {housing.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.housing && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>

              <div className="w-full">
                <Label htmlFor="loan">
                  Loan<span className="text-red-500">*</span>
                </Label>
                <input
                  type="hidden"
                  {...register("loan", {
                    required: "This field is required",
                  })}
                />
                <Select
                  onValueChange={(value) =>
                    setValue("loan", value, { shouldValidate: true })
                  }
                >
                  <SelectTrigger className="w-full mt-2" name="loan">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border border-white bg-[#14142D] text-white">
                    <SelectGroup>
                      {loanData.map((loan) => (
                        <SelectItem key={loan.value} value={loan.value}>
                          {loan.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.loan && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
            </div>
          </div>
          {/* Campaign Information */}
          <div className="text-white min-w-6xl rounded-lg bg-[#14142D] p-5 pb-7 mt-5">
            <h1 className="text-lg font-semibold">Campaign Information</h1>
            <div className="grid grid-cols-2 gap-5 mt-3">
              <div className="w-full">
                <Label htmlFor="day">
                  Day<span className="text-red-500">*</span>
                </Label>
                <input
                  type="hidden"
                  {...register("day", { required: "This field is required" })}
                />
                <Select
                  onValueChange={(value) =>
                    setValue("day", value, { shouldValidate: true })
                  }
                >
                  <SelectTrigger className="w-full mt-2" name="day">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border border-white bg-[#14142D] text-white">
                    <SelectGroup>
                      {dayData.map((day) => (
                        <SelectItem key={day.value} value={day.value}>
                          {day.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.day && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
              <div className="w-full">
                <Label htmlFor="month">
                  Month<span className="text-red-500">*</span>
                </Label>
                <input
                  type="hidden"
                  {...register("month", { required: "This field is required" })}
                />
                <Select
                  onValueChange={(value) =>
                    setValue("month", value, { shouldValidate: true })
                  }
                >
                  <SelectTrigger className="w-full mt-2" name="month">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border border-white bg-[#14142D] text-white">
                    <SelectGroup>
                      {monthData.map((month) => (
                        <SelectItem key={month.value} value={month.value}>
                          {month.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.month && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>

              <div className="w-full">
                <Label htmlFor="duration">
                  Duration<span className="text-red-500">*</span>
                </Label>
                <Input
                  {...register("duration", {
                    required: "This field is required",
                  })}
                  type="number"
                  name="duration"
                  className="mt-2"
                />
                {errors.duration && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
              <div className="w-full">
                <Label htmlFor="campaign">
                  Campaign<span className="text-red-500">*</span>
                </Label>
                <Input
                  {...register("campaign", {
                    required: "This field is required",
                  })}
                  type="number"
                  name="campaign"
                  className="mt-2"
                />
                {errors.campaign && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
            </div>
          </div>
          {/*Previous Campaign Information */}
          <div className="text-white min-w-6xl rounded-lg bg-[#14142D] p-5 pb-7 mt-5">
            <h1 className="text-lg font-semibold">
              Previous Campaign Information
            </h1>
            <div className="grid grid-cols-2 gap-5 mt-3">
              <div className="w-full">
                <Label htmlFor="pdays">
                  PDay<span className="text-red-500">*</span>
                </Label>
                <Input
                  {...register("pdays", { required: "This field is required" })}
                  type="number"
                  name="pdays"
                  className="mt-2"
                />
                {errors.pdays && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
              <div className="w-full">
                <Label htmlFor="pdays">
                  Previous<span className="text-red-500">*</span>
                </Label>
                <Input
                  {...register("previous", {
                    required: "This field is required",
                  })}
                  type="number"
                  name="previous"
                  className="mt-2"
                />
                {errors.previous && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>

              <div className="w-full">
                <Label htmlFor="previous_outcome">
                  POutcome<span className="text-red-500">*</span>
                </Label>
                <input
                  type="hidden"
                  {...register("poutcome", {
                    required: "This field is required",
                  })}
                />
                <Select
                  onValueChange={(value) =>
                    setValue("poutcome", value, {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger
                    className="w-full mt-2"
                    name="previous_outcome"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border border-white bg-[#14142D] text-white">
                    <SelectGroup>
                      {previousOutcomeData.map((previousOutcome) => (
                        <SelectItem
                          key={previousOutcome.value}
                          value={previousOutcome.value}
                        >
                          {previousOutcome.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.poutcome && (
                  <div className="text-red-500 text-sm mt-2">
                    This field is required
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="min-w-6xl  mt-5 text-center">
            <CustomButton
              type="submit"
              variant="primary"
              className="w-full"
              // onClick={() => handleSubmit()}
            >
              Submit Information
            </CustomButton>
          </div>
        </form>
      </div>
    </MainLayout>
  );
}
