import Home from "./pages/Home.tsx";
import Features from "./pages/Features.tsx";
import HowItWorks from "./pages/HowItWorks.tsx";
import GetStarted from "./pages/GetStarted.tsx";
import Contacts from "./pages/Contacts.tsx";
import Result from "./pages/Result.tsx";

export const Routes = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/features",
    element: <Features />,
  },
  {
    path: "/how-it-works",
    element: <HowItWorks />,
  },
  {
    path: "/get-started",
    element: <GetStarted />,
  },
  {
    path: "/contacts",
    element: <Contacts />,
  },
  {
    path: "/result",
    element: <Result />,
  },
];
