import React from "react";
import { Check } from "lucide-react";

export const PricingTiers = () => {
  const plans = [
    {
      name: "Silver",
      originalPrice: "NPR11000",
      currentPrice: "NPR9999",
      period: "/ month",
      features: [
        "4 Social Media feed post",
        "4Stories",
        "2 Reels",
        "1 Advertisement post",
        "Ad boosting",
        "Social media management",
      ],
    },
    {
      name: "Silver",
      originalPrice: "NPR16999",
      currentPrice: "NPR14999",
      period: "/ month",
      features: [
        "5 Social Media Feed Posts",
        "5 Stories",
        "3 Reels",
        "2 Advertisement post",
        "Ad boosting",
        "Social Media Setup and Maintenance",
        "Website Management with SEO",
        "Digital Marketing & Consultation",
      ],
    },
    {
      name: "Gold",
      originalPrice: "NPR26999",
      currentPrice: "NPR24999",
      period: "/ month",
      features: [
        "Dedicated Workforce",
        "10 Social Media Feed Posts",
        "5 On-Page SEO Optimised Articles",
        "Full Fledged SMM",
        "Customized Ad Boosting",
        "Professional Business Guidance",
        "Website Management",
      ],
    },
  ];

  return (
    <div className=" px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="border-t-4 border-blue-400 pt-8 pb-6 px-8">
                <h3 className="text-2xl font-semibold text-gray-800 text-center mb-6">
                  {plan.name}
                </h3>

                <div className="text-center mb-8">
                  <span className="text-orange-400 line-through text-lg font-medium">
                    {plan.originalPrice}
                  </span>
                  <div className="mt-1">
                    <span className="text-blue-600 text-3xl font-bold">
                      {plan.currentPrice}
                    </span>
                    <span className="text-gray-500 text-sm ml-1">
                      {plan.period}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start">
                      <Check className="w-5 h-5 text-blue-500 mr-3 mt-0.5 shrink-0" />
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded transition-colors">
                  CHOOSE PLAN
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
