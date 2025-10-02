import {
  Brain,
  ChartColumnIncreasing,
  Database,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";

export const featuresData = [
  {
    icon: <Brain className="text-[#0015ff]" />,
    category: "Core Feature",
    title: "ML-Powered Risk Assessment",
    description:
      "Advanced machine learning models analyze hundreds of data points to predict loan risk probability.",
  },
  {
    icon: <Zap className="text-[#ffdd00]" />,
    category: "Core Feature",
    title: "Real-Time Data Processing",
    description:
      "Get instant risk assessments in under 3 seconds, enabling faster loan approval decisions.",
  },
  {
    icon: <ChartColumnIncreasing className="text-[#00ff00]" />,
    category: "Core Feature",
    title: "Comprehensive Data Analysis",
    description:
      "Analyze demographic information, financial information patterns, current and previous campaign data.",
  },

  {
    icon: <ShieldCheck className="text-[#ff4d4d]" />,
    category: "Core Feature",
    title: "Fraud Detection & Security",
    description:
      "Detect suspicious patterns and anomalies in loan applications to prevent fraud and ensure data security.",
  },
  {
    icon: <Database className="text-[#8a2be2]" />,
    category: "Core Feature",
    title: "Scalable Data Integration",
    description:
      "Seamlessly integrate with multiple data sources, including credit bureaus, financial APIs, and banking records.",
  },
  {
    icon: <TrendingUp className="text-[#0099ff]" />,
    category: "Core Feature",
    title: "Predictive Insights Dashboard",
    description:
      "Interactive dashboards provide lenders with predictive analytics and trends for smarter decision-making.",
  },
];
