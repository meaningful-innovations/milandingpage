"use client";

import Link from "next/link";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center space-y-16">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Simple Pricing
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Choose the plan that works for your team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                price: "Free",
                description: "Perfect for individuals and small teams",
                features: ["Up to 100 queries/month", "Basic visualizations", "Email support"]
              },
              {
                name: "Professional",
                price: "$29",
                period: "/month",
                description: "For growing teams and businesses",
                features: ["Unlimited queries", "Advanced analytics", "Priority support", "Custom integrations"],
                popular: true
              },
              {
                name: "Enterprise",
                price: "Custom",
                description: "For large organizations",
                features: ["Everything in Professional", "Dedicated support", "Custom deployment", "SLA guarantee"]
              }
            ].map((plan, index) => (
              <div key={index} className={`bg-gray-900/50 p-8 rounded-2xl border ${plan.popular ? 'border-green-500' : 'border-gray-800'} relative`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-green-500 text-black px-4 py-1 rounded-full text-sm font-medium">Most Popular</span>
                  </div>
                )}
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-semibold text-white">{plan.name}</h3>
                  <div className="space-y-1">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    {plan.period && <span className="text-gray-400">{plan.period}</span>}
                  </div>
                  <p className="text-gray-400">{plan.description}</p>
                  <ul className="space-y-2 text-left">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2 text-gray-300">
                        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="#get-started"
                    className={`block w-full py-3 rounded-lg font-semibold transition-colors ${
                      plan.popular 
                        ? 'bg-green-500 text-black hover:bg-green-400' 
                        : 'bg-white text-black hover:bg-gray-100'
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
