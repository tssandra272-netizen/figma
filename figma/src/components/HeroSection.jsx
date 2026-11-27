import heroImage from "../assets/Illustration(1).png";

export default function HeroSection() {
  return (
    <section className="bg-white px-6 py-10">

      <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-2">

        {/* Left Content */}
        <div>
          <h1 className="text-5xl font-semibold leading-tight text-black">
            Navigating the digital landscape for success
          </h1>

          <p className="mt-6 text-base leading-7 text-gray-700">
            Our digital marketing agency helps businesses grow and succeed
            online through SEO, PPC, social media marketing, and content creation.
          </p> 

          <button className="mt-8 rounded-xl bg-[#191A23] px-8 py-4 text-white hover:bg-[#B9FF66] hover:text-black">
            Book a consultation
          </button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={heroImage}
            alt="Hero illustration(1)"
            className="w-full max-w-[520px] object-contain"
          />
        </div>

      </div>

    </section>
  );
}