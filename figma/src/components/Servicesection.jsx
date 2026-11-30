import { ArrowUpRight } from "lucide-react";

import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";
import card4 from "../assets/card4.png";
import card5 from "../assets/card5.png";
import card6 from "../assets/card6.png";

const services = [
  {
    title: ["Search engine", "optimization"],
    bg: "bg-[#F3F3F3]",
    highlight: "bg-[#B9FF66]",
    image: card1,
    text: "text-black",
    arrow: "bg-[#191A23] text-[#B9FF66]",
  },
  {
    title: ["Pay-per-click", "advertising"],
    bg: "bg-[#B9FF66]",
    highlight: "bg-white",
    image: card2,
    text: "text-black",
    arrow: "bg-[#191A23] text-[#B9FF66]",
  },
  {
    title: ["Social Media", "Marketing"],
    bg: "bg-[#191A23]",
    highlight: "bg-white",
    image: card3,
    text: "text-white",
    arrow: "bg-white text-[#191A23]",
  },
  {
    title: ["Email", "Marketing"],
    bg: "bg-[#F3F3F3]",
    highlight: "bg-[#B9FF66]",
    image: card4,
    text: "text-black",
    arrow: "bg-[#191A23] text-[#B9FF66]",
  },
  {
    title: ["Content", "Creation"],
    bg: "bg-[#B9FF66]",
    highlight: "bg-white",
    image: card5,
    text: "text-black",
    arrow: "bg-[#191A23] text-[#B9FF66]",
  },
  {
    title: ["Analytics and", "Tracking"],
    bg: "bg-[#191A23]",
    highlight: "bg-[#B9FF66]",
    image: card6,
    text: "text-white",
    arrow: "bg-white text-[#191A23]",
  },
];

export default function ServicesSection() {
  return (
    <section className="w-full bg-white px-6 py-16">

      <div className="mx-auto max-w-[1240px]">

        {/* Heading Section */}

        <div className="mb-12 flex flex-col items-start gap-6 md:flex-row md:items-center">

          <h2 className="w-fit rounded-md bg-[#B9FF66] px-2 py-1 text-3xl font-semibold text-black">
            
          </h2>

          

        </div>


        {/* Services Cards */}

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">

          {services.map((service, index) => (

            <div
              key={index}
              className={`
                ${service.bg}
                group
                flex
                min-h-[312px]
                w-full
                items-center
                justify-between
                overflow-hidden
                rounded-[25px]
                border
                border-[#191A23]
                px-6
                py-7
                shadow-[0_5px_0_#191A23]
                transition-all
                duration-300
                hover:-translate-y-1
                md:px-8
              `}
            >

              {/* Left Content */}

              <div className="flex h-full flex-1 flex-col justify-between">

                {/* Title */}

                <h3 className="text-xl font-medium leading-6">

                  {service.title.map((line, i) => (

                    <span
                      key={i}
                      className={`
                        ${service.highlight}
                        ${service.text}
                        mb-1
                        block
                        w-fit
                        rounded
                        px-1
                      `}
                    >
                      {line}
                    </span>

                  ))}

                </h3>


                {/* Learn More */}

                <a
                  href="#contact"
                  className={`flex w-fit items-center gap-3 text-sm ${service.text}`}
                >

                  <span
                    className={`
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-full
                      ${service.arrow}
                    `}
                  >

                    <ArrowUpRight size={23} />

                  </span>

                  Learn more

                </a>

              </div>


              {/* Right Image */}

              <div className="flex h-full w-[45%] items-center justify-center">

                <img
                  src={service.image}
                  alt={service.title.join(" ")}
                  className="
                    h-auto
                    w-full
                    max-w-[190px]
                    object-contain
                    transition-transform
                    duration-500
                    group-hover:scale-110
                  "
                />

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}