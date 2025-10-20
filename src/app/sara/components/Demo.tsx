"use client";

export default function Demo() {

  return (
    <section className="py-24 bg-gray-950" id="demo">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center space-y-16">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              See SARA in Action
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Watch how easy it is to get insights from your data
            </p>
          </div>

          {/* Video Demo */}
          <div className="max-w-5xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden ring-1 ring-black/5 shadow-2xl bg-black">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/EMi_BCmhgEA?modestbranding=1&rel=0&showinfo=0&controls=1&autoplay=0&mute=0&enablejsapi=1&vq=hd720"
                title="SARA Demo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          {/* Interactive Demo */}
         
        </div>
      </div>
    </section>
  );
}

