"use client";

export default function Features() {
  const features = [
    {
      title: "AI Powered Results",
      description: "Leverage advanced AI to get intelligent insights and recommendations",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          {/* Sparkles/Magic icon */}
          <path d="M12 2L13.5 6.5L18 8L13.5 9.5L12 14L10.5 9.5L6 8L10.5 6.5L12 2ZM19 3L19.5 4.5L21 5L19.5 5.5L19 7L18.5 5.5L17 5L18.5 4.5L19 3ZM5 15L5.5 16.5L7 17L5.5 17.5L5 19L4.5 17.5L3 17L4.5 16.5L5 15ZM20 12L20.5 13.5L22 14L20.5 14.5L20 16L19.5 14.5L18 14L19.5 13.5L20 12ZM3 6L3.5 7.5L5 8L3.5 8.5L3 10L2.5 8.5L1 8L2.5 7.5L3 6ZM16 18L16.5 19.5L18 20L16.5 20.5L16 22L15.5 20.5L14 20L15.5 19.5L16 18Z"/>
        </svg>
      )
    },
    {
      title: "Smart SQL Generation",
      description: "Generate complex SQL queries with natural language input",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          {/* Database icon - three stacked cylinders */}
          <path d="M12 3C7.58 3 4 4.79 4 7s3.58 4 8 4 8-1.79 8-4-3.58-4-8-4zM4 9c0 2.21 3.58 4 8 4s8-1.79 8-4v2c0 2.21-3.58 4-8 4s-8-1.79-8-4V9zM4 13c0 2.21 3.58 4 8 4s8-1.79 8-4v2c0 2.21-3.58 4-8 4s-8-1.79-8-4v-2z"/>
        </svg>
      )
    },
    {
      title: "Interactive Dashboards",
      description: "Create beautiful, interactive charts and visualizations",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          {/* Bar chart icon - three vertical bars of increasing height */}
          <path d="M4 9h4v11H4V9zm6-5h4v16h-4V4zm6 8h4v8h-4v-8z"/>
        </svg>
      )
    },
    {
      title: "Real-time Analytics",
      description: "Get instant insights with live data processing",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          {/* Lightning bolt icon */}
          <path d="M7 2v11h3v9l7-12h-4l4-8z"/>
        </svg>
      )
    },
    {
      title: "Easy Sharing",
      description: "Share dashboards and reports with your team",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          {/* Share icon - circle with arrows pointing outwards */}
          <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
        </svg>
      )
    },
    {
      title: "Secure & Reliable",
      description: "Enterprise-grade security with data protection",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          {/* Shield icon */}
          <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9L10,17Z"/>
        </svg>
      )
    }
  ];

  return (
    <section id="features" className="relative bg-gray-950 py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Everything you need to transform your data into actionable insights
          </p>
        </div>

         {/* Features Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
           {features.map((feature, index) => (
             <div 
               key={index} 
               className="bg-gray-900/50 p-12 rounded-xl border border-gray-800 hover:border-gray-700 transition-all duration-300 hover:bg-gray-900/70 min-h-[300px]"
             >
               <div className="flex flex-col items-center text-center space-y-6">
                 {/* Icon */}
                 <div className="w-20 h-20 bg-green-500/20 rounded-lg flex items-center justify-center text-green-400">
                   {feature.icon}
                 </div>
                 
                 {/* Title */}
                 <h3 className="text-2xl font-semibold text-white">
                   {feature.title}
                 </h3>
                 
                 {/* Description */}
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
