"use client";

export default function Features() {
  const features = [
    {
      title: "Procedure Health at a Glance",
      description: "See 'the Engage': colour-coded health (green, yellow, orange, red) of procedures within and across departments. Inspired by air quality maps—visibility leadership often lacks.",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      )
    },
    {
      title: "Crowd-Sourced Feedback",
      description: "Staff rate, rank, and recommend improvements. One place to collect and consolidate feedback from hundreds of employees—so recommendations don't go unnoticed.",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
        </svg>
      )
    },
    {
      title: "Saved Views for Meetings",
      description: "Create and save views—which departments, procedures, and assets are visible—then share the right view for each part of the meeting agenda. Built for discussion.",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z"/>
        </svg>
      )
    },
    {
      title: "Engagement Points & Who-Does-What",
      description: "Earn engagement points for recommendations (e.g. redeemable at all-staff meetings). See how procedures connect across departments—especially helpful for new staff onboarding.",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L13.5 6.5L18 8L13.5 9.5L12 14L10.5 9.5L6 8L10.5 6.5L12 2ZM19 3L19.5 4.5L21 5L19.5 5.5L19 7L18.5 5.5L17 5L18.5 4.5L19 3Z"/>
        </svg>
      )
    },
    {
      title: "Show/Hide Assets",
      description: "Toggle departments, sub-departments, software platforms, and procedure names so the screen isn't overwhelming. Focus on what matters for the conversation.",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
        </svg>
      )
    },
    {
      title: "AI-Summarized Feedback",
      description: "Leverage AI to summarize feedback and recommendations collected from the crowd. Leadership gets clear signals without reading hundreds of comments.",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/>
        </svg>
      )
    }
  ];

  return (
    <section id="features" className="relative bg-gray-950 py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            One Seamless Experience
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Process visualization and crowd feedback in one place—built for higher ed and complex institutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900/50 p-12 rounded-xl border border-gray-800 hover:border-gray-700 transition-all duration-300 hover:bg-gray-900/70 min-h-[300px]"
            >
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400">
                  {feature.icon}
                </div>

                <h3 className="text-2xl font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="text-gray-400 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
