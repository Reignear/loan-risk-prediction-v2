import { Label } from "@/components/ui/label";
import MainLayout from "../layout/MainLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";
import { contactData } from "../data/ContactData";
import CustomButton from "../components/Button";
const Contacts = () => {
  return (
    <MainLayout>
      <div className="">
        <div className="text-center">
          <h1 className="text-white font-bold text-6xl">
            Get in Touch with Our Team
          </h1>
          <p className="text-white tracking-widest text-lg mt-2">
            Ready to revolutionize your lending process? Contact us to learn
            more about our AI-powered risk assessment platform.
          </p>
        </div>
        <div className="grid grid-cols-2 px-20 py-10 gap-5">
          <div className="bg-[#14142D] min-h-96 rounded-lg p-5 text-white">
            <h1 className="text-lg">Send us a Message</h1>
            <form action="">
              <div className="grid grid-cols-2 gap-2 mt-5">
                <div>
                  <Label htmlFor="firstaname">First name</Label>
                  <Input id="firstaname" className="mt-2 text-white" />
                </div>
                <div>
                  <Label htmlFor="lastname">Last name</Label>
                  <Input id="lastname" className="mt-2 text-white" />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-2">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" className="mt-2 text-white" />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-2">
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" className="mt-2 text-white" />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-2">
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" className="mt-2 text-white" />
                </div>
              </div>
              <CustomButton variant="primary" className="mt-5 w-full">
                Send message
              </CustomButton>
            </form>
          </div>
          <div className="grid grid-cols-1 gap-5">
            <div className="bg-[#14142D] h-full rounded-lg p-5 text-white">
              <h1 className="text-lg">Contact Information</h1>
              <div className="flex gap-5 mt-5 items-start">
                <div className="p-3 bg-[#885fbd33] rounded-full">
                  <Mail />
                </div>
                <div>
                  <h1>Email</h1>
                  {contactData.map((contact) => (
                    <p key={contact.email}>- {contact.email}</p>
                  ))}
                </div>
              </div>
              <div className="flex gap-5 mt-5 items-start">
                <div className="p-3 bg-[#885fbd33] rounded-full">
                  <Phone />
                </div>
                <div>
                  <h1>Phone</h1>
                  {contactData.map((contact) => (
                    <p key={contact.phone}> {contact.phone}</p>
                  ))}
                </div>
              </div>
              <div className="flex gap-5 mt-5 items-start">
                <div className="p-3 bg-[#885fbd33] rounded-full">
                  <MapPin />
                </div>
                <div>
                  <h1>Address</h1>
                  {contactData.map((contact) => (
                    <p key={contact.address}>- {contact.address}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Contacts;
