import React from "react";
import Hero1 from "../../assets/Images/Hero1.webp";
import aboutmission from "../../assets/Images/aboutvision.webp";
import aboutvision from "../../assets/Images/aboutmission.webp";

export const AboutUsSection = ({ onNavigateToServices }) => {
  const handleNavigateToServices = () => {
    if (onNavigateToServices) {
      onNavigateToServices();
    } else {
      window.location.href = "/services";
    }
  };

  const cards = [
    {
      title: "Mission",
      highlight: "Mission",
      img: aboutmission,
      description:
        "Our mission is to grow your business through a variety of IT services tailored to your needs. We never say 'No' to you and are committed to your success.",
    },
    {
      title: "Plan",
      highlight: "Plan",
      img: Hero1,
      description:
        "We plan in detail. We extract all the information of your business and do whatever it takes to grow your business digitally and be one of the recognised company in Nepal.",
    },
    {
      title: "Vision",
      highlight: "Vision",
      img: aboutvision,
      description:
        "We aim to be Nepal's number one IT company, recognized for our outstanding services and trusted by clients who are willing to recommend us.",
    },
  ];

  return (
    <section className="py-16 px-4">
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">About Us</h2>
        <div className="w-16 h-1 bg-[#4292CF] mx-auto mt-1 "></div>
        <p className="mt-8 text-gray-600 mx-auto text-justify text-[14.8px] max-w-6xl">
          Digital Pravidhi is a leading IT company in Nepal. Located at
          Anamnagar Kathmandu, the heart of Nepal, we offer probably the best
          and complete deal. We have a talented team of professionals for all
          your technical needs with over 5 years of professional experience in
          their related field who are highly committed to help you become more
          agile, competitive and profitable through listening, guiding and
          executing your goal. With a professional package of generously
          customized services this company in Nepal has been serving clients
          worldwide at the most affordable rates. Our top priority services are
          Web development, Psd To Html, CMS, Native Apps Development, Hybrid
          Apps Developments, Software Development, Digital Marketing, Graphics
          Designing, SEO, Video Creations and On demand IT services to our
          personal and corporate clients worldwide at most reasonable rates. In
          other words, we can provide everything you need to Grow Your Business
          Digitally.{" "}
          <a href="#" className="text-[#5bb2f5]">
            Learn More
          </a>
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md overflow-hidden border-[#f3f3f3] transition-all duration-300 border-10"
          >
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-2xl font-bold mb-4">
                Our <span className="text-[#4292CF]">{card.highlight}</span>
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6 text-[14px]">
                {card.description}
              </p>
              <button
                onClick={handleNavigateToServices}
                className="text-yellow-500 text-2xl font-bold hover:text-yellow-600 transition-colors cursor-pointer"
                aria-label={`Navigate to ${card.title} services`}
              >
                »
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
