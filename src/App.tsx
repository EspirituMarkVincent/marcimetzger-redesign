import "./App.css";
import UIIcon from "./assets/UI";
import Images from "./assets/images";
import GalleryImg from "./assets/gallery";
import { useState } from "react";

function App() {
  const [enlarged, setEnlarged] = useState<number | null>(null);

  return (
    <main>
      <section className="font-manrope min-h-screen overflow-hidden bg-gray-300">
        <div className="box-border grid min-h-screen w-full grid-rows-[auto_1fr_auto] gap-4 p-4 sm:p-6 md:p-8">
          {/* Header */}
          <header className="relative flex items-center justify-between rounded-full bg-white px-5 py-3 md:px-8">
            {/* Menu Bar */}
            <button className="flex cursor-pointer items-center gap-2 text-gray-900 hover:text-gray-600">
              <UIIcon.Menu className="h-7 w-7 sm:h-8 sm:w-8" />
              <p className="text-xl font-light sm:text-2xl md:text-3xl">MENU</p>
            </button>
            {/* Center Logo */}
            <div className="absolute left-1/2 -translate-x-1/2 transform">
              <img
                className="h-8 object-contain sm:h-10 md:h-12"
                src={Images.Logo}
                alt="Logo"
              />
            </div>
            {/* Contact */}
            <button className="hidden rounded-full border bg-white px-3 py-1 text-xl font-light text-gray-900 transition duration-300 ease-in-out hover:bg-gray-900 hover:text-white sm:block md:px-4 md:text-2xl">
              CONTACT
            </button>
          </header>

          {/* Body */}
          <div className="grid grid-cols-1 gap-2 overflow-hidden md:grid-cols-[45%_1fr] md:gap-4">
            {/* Left Box */}
            <div className="flex flex-col justify-between rounded-3xl bg-white p-6 md:p-10">
              {/* Greetings */}
              <h1 className="text-4xl font-medium text-gray-700 sm:text-5xl md:text-6xl">
                Pahrump's <br /> Trusted <br />
                Realtor for Nearly <br />
                <span className="text-gray-900">3 Decades</span>
              </h1>
              {/* Achievements */}
              <div className="mt-10 flex flex-col items-center gap-20 sm:flex-row sm:gap-5">
                <div className="flex flex-col items-center text-gray-900">
                  <UIIcon.Client className="mb-4 h-8 w-8 sm:h-10 sm:w-10" />
                  <p className="max-w-[180px] text-center text-lg font-medium sm:text-xl">
                    Helped nearly 90 clients in 2021
                  </p>
                </div>
                <div className="flex flex-col items-center text-gray-900">
                  <UIIcon.Sales className="mb-4 h-8 w-8 sm:h-10 sm:w-10" />
                  <p className="max-w-[180px] text-center text-lg font-medium sm:text-xl">
                    Closed 28.5 million in sales
                  </p>
                </div>
              </div>
            </div>

            {/* Right Box */}
            <div className="flex items-center justify-center rounded-3xl bg-white p-3 md:p-5">
              <div className="group relative h-full w-full overflow-hidden rounded-3xl">
                {/* Background Image */}
                <img
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  src={Images.HomePage}
                  alt="Homepage"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black to-transparent opacity-80"></div>

                {/* Profile Content */}
                <div className="relative z-10 flex h-full flex-col items-end justify-end p-4 sm:p-6 md:p-8">
                  <img
                    className="mb-3 h-20 w-20 rounded-full sm:h-24 sm:w-24 md:h-28 md:w-28"
                    src={Images.Profile2}
                    alt="Profile"
                  />
                  <div className="text-right">
                    <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                      MARCI METZGER
                    </h1>
                    <p className="text-sm text-white sm:text-base">
                      THE RIDGE REALTY GROUP
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-5">
            {[
              { icon: UIIcon.Facebook, name: "Facebook" },
              { icon: UIIcon.Instagram, name: "Instagram" },
              { icon: UIIcon.LinkedIn, name: "LinkedIn" },
              { icon: UIIcon.Yelp, name: "Yelp" },
            ].map(({ icon: Icon, name }) => (
              <button
                key={name}
                className="flex min-w-[150px] flex-1 items-center justify-center gap-2 rounded-3xl bg-white px-5 py-3 text-lg text-gray-900 transition-all duration-300 ease-in-out hover:scale-105 hover:bg-gray-900 hover:text-white sm:py-4 sm:text-xl md:text-2xl"
              >
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                <span>{name}</span>
              </button>
            ))}
          </footer>
        </div>
      </section>

      <section className="font-manrope flex min-h-screen flex-col bg-gray-300 px-8">
        {/* Header */}
        <h1 className="p-5 text-center text-7xl font-medium text-gray-900">
          Get It Sold
        </h1>
        <div className="flex flex-col">
          {/* 1st Block */}
          <div className="group flex flex-col items-center gap-10 overflow-hidden rounded-3xl p-10 text-center transition-all duration-500 ease-out md:flex-row">
            <img
              className="h-[400px] w-full rounded-3xl object-cover transition-transform duration-700 ease-out group-hover:scale-105 md:w-1/2"
              src={Images.Sample1}
              alt="Top Residential Sales"
            />
            <div className="flex flex-col justify-center gap-5 md:w-1/2">
              <h2 className="text-5xl font-semibold text-gray-900">
                Top Residential Sales Last 5 Years
              </h2>
              <p className="text-lg leading-relaxed font-light text-gray-700">
                We helped nearly 90 clients in 2021, and closed 28.5 million in
                sales! Our team works hard everyday to grow and learn, so that
                we may continue to excel in our market. Our clients deserve our
                best, & we want to make sure our best is better every year.Get
                it SOLD! We exhaust every avenue to ensure our listings are at
                the fingertips of every possible buyer, getting you top dollar
                for your home.
              </p>
            </div>
          </div>
          {/* 2nd Block */}
          <div className="group flex flex-col items-center gap-10 overflow-hidden rounded-3xl p-10 text-center transition-all duration-500 ease-out md:flex-row-reverse">
            <img
              className="h-[400px] w-full rounded-3xl object-cover transition-transform duration-700 ease-out group-hover:scale-105 md:w-1/2"
              src={Images.Sample2}
              alt="Get it sold"
            />
            <div className="flex flex-col justify-center gap-5 md:w-1/2">
              <h2 className="text-5xl font-semibold text-gray-900">
                Don’t Just List It...
              </h2>
              <p className="text-lg leading-relaxed font-light text-gray-700">
                Get it SOLD! We exhaust every avenue to ensure our listings are
                at the fingertips of every possible buyer, getting you top
                dollar for your home.
              </p>
            </div>
          </div>
          {/* 3rd Block */}
          <div className="group flex flex-col items-center gap-10 overflow-hidden rounded-3xl p-10 transition-all duration-500 ease-out md:flex-row">
            <img
              className="h-[400px] w-full rounded-3xl object-cover transition-transform duration-700 ease-out group-hover:scale-105 md:w-1/2"
              src={Images.Sample3 || Images.Sample1}
              alt="Guide to Buyers"
            />
            <div className="flex flex-col justify-center gap-5 text-center md:w-1/2">
              <h2 className="text-5xl font-semibold text-gray-900">
                Guide to Buyers
              </h2>
              <p className="text-lg leading-relaxed font-light text-gray-700">
                Nobody knows the market like we do. Enjoy having a pro at your
                service. Market analysis, upgrades lists, contractors on speed
                dial, & more!
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="font-manrope h-screen bg-gray-300 p-5">
        <div className="relative h-full overflow-hidden rounded-3xl bg-white">
          {/* Background Image */}
          <img
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            src={Images.Sample4}
            alt="Find your dream home"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent"></div>
          {/* Overlay Content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-white sm:p-10">
            {/* Heading */}
            <div className="mb-10 text-center">
              <h1 className="text-5xl font-bold drop-shadow-md sm:text-6xl md:text-7xl">
                Find Your Dream Home
              </h1>
              <p className="mt-4 text-lg font-light text-gray-200 sm:text-xl">
                Search Listings That Match You
              </p>
            </div>
            {/* Form */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-5">
              {[
                {
                  label: "Location",
                  options: ["Manila", "Cebu", "Davao"],
                },
                {
                  label: "Type",
                  options: ["House", "Condo", "Apartment", "Lot"],
                },
                {
                  label: "Sort By",
                  options: [
                    "Newest",
                    "Price: Low to High",
                    "Price: High to Low",
                  ],
                },
                { label: "Bedrooms", options: ["1", "2", "3", "4+"] },
                { label: "Baths", options: ["1", "2", "3", "4+"] },
                { label: "Min Price", options: ["₱1M", "₱2M", "₱5M", "₱10M+"] },
                {
                  label: "Max Price",
                  options: ["₱5M", "₱10M", "₱20M", "₱50M+"],
                },
              ].map(({ label, options }) => (
                <select
                  key={label}
                  className="min-w-[150px] rounded-2xl bg-white/50 bg-position-[right_1rem_center] px-4 py-2 pr-10 text-gray-800 backdrop-blur-sm transition sm:min-w-40 sm:px-5 sm:py-3"
                >
                  <option disabled selected hidden>
                    {label}
                  </option>
                  {options.map((ot) => (
                    <option key={ot}>{ot}</option>
                  ))}
                </select>
              ))}
              <button className="rounded-2xl bg-gray-900 px-6 py-2 text-white transition hover:bg-gray-800 sm:px-8 sm:py-3">
                Search
              </button>
              {/* Badge Bar */}
              <div className="absolute right-6 bottom-6 flex items-center justify-center gap-5 rounded-3xl bg-white px-6 py-3 shadow-lg">
                {[
                  UIIcon.Badge1,
                  UIIcon.Badge2,
                  UIIcon.Badge3,
                  UIIcon.Badge4,
                ].map((image) => (
                  <img src={image} className="h-10 w-auto" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="font-manrope flex min-h-screen flex-col bg-gray-300 px-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="p-5 text-6xl font-medium text-gray-900">
            Photo Gallery
          </h1>
          <div className="flex items-center gap-4 text-4xl">
            <button
              onClick={() =>
                setEnlarged((prev) => (prev === null ? 0 : (prev - 1 + 7) % 7))
              }
              className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-900 text-white transition hover:bg-gray-700"
            >
              {"<"}
            </button>
            <button
              onClick={() =>
                setEnlarged((prev) => (prev === null ? 0 : (prev + 1) % 7))
              }
              className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-900 text-white transition hover:bg-gray-700"
            >
              {">"}
            </button>
          </div>
        </div>
        {/* Gallery */}
        <div className="flex h-[600px] w-full gap-[2px] overflow-hidden rounded-3xl bg-white shadow-inner">
          {[
            GalleryImg.G1,
            GalleryImg.G2,
            GalleryImg.G3,
            GalleryImg.G4,
            GalleryImg.G5,
            GalleryImg.G6,
            GalleryImg.G7,
          ].map((img, index) => (
            <div
              key={index}
              onClick={() => setEnlarged(enlarged === index ? null : index)}
              className={`relative h-full cursor-pointer overflow-hidden transition-all duration-700 ease-in-out ${
                enlarged === index ? "flex-5" : "flex-[0.3]"
              }`}
            >
              <img
                src={img}
                className="h-full w-full object-cover transition-transform duration-700 ease-in-out hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="font-manrope flex h-screen w-screen flex-col justify-center bg-gray-300 p-5">
        <div className="flex h-full w-full flex-col rounded-3xl bg-white p-8">
          <h1 className="text-7xl font-semibold text-gray-900">Our Services</h1>
          <div className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                img: Images.Service1,
                title: "Real Estate Done Right",
                text: `Nervous about your property adventure? Don’t be. Whether you're
                      getting ready to buy or sell your residence, looking at investment
                      properties, or just curious about the markets, our team ensures
                      you get the best experience possible!`,
              },
              {
                img: Images.Service2,
                title: "Commercial & Residential",
                text: `Large or small, condo or mansion, we can find it and get at the
                      price that's right. Fixer-uppers? Luxury? We can help with all of
                      it! We live, work, and play in this community. Happy to help you
                      find where to put your hard-earned dollars.`,
              },
              {
                img: Images.Service3,
                title: "Rely on Expertise",
                text: `If you have questions about affordability, credit, and loan
                      options, trust us to connect you with the right people to get the
                      answers you need in a timely fashion. We make sure you feel
                      confident and educated every step of the way.`,
              },
            ].map((service, index) => (
              <div
                key={index}
                className="flex flex-col items-start justify-center rounded-2xl p-6 transition"
              >
                <img
                  src={service.img}
                  className="mb-4 h-80 w-full rounded-2xl object-cover"
                />
                <h2 className="mb-2 text-2xl font-semibold text-gray-900">
                  {service.title}
                </h2>
                <p className="text-gray-700">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="font-manrope min-h-screen bg-gray-300 p-5">
        <div className="rounded-3xl bg-white p-8 md:p-12">
          <h1 className="mb-10 text-center text-5xl font-semibold text-gray-900 md:text-7xl">
            Get In Touch
          </h1>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {/* Contact Form */}
            <div className="flex flex-col">
              <h2 className="mb-6 text-3xl font-semibold text-gray-900">
                Send Message
              </h2>
              <div className="flex flex-col gap-5">
                <div>
                  <label className="mb-2 block text-lg font-medium text-gray-700">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    className="w-full rounded-2xl border border-gray-300 px-4 py-3 text-gray-900 transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-lg font-medium text-gray-700">
                    Email*
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="w-full rounded-2xl border border-gray-300 px-4 py-3 text-gray-900 transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-lg font-medium text-gray-700">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    className="w-full rounded-2xl border border-gray-300 px-4 py-3 text-gray-900 transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900 focus:outline-none"
                  />
                </div>
                <button className="rounded-2xl bg-gray-900 px-8 py-3 text-lg font-medium text-white transition hover:bg-gray-700">
                  Send Message
                </button>
                <p className="text-sm text-gray-600">
                  This site is protected by reCAPTCHA and the Google{" "}
                  <a href="#" className="underline hover:text-gray-900">
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a href="#" className="underline hover:text-gray-900">
                    Terms of Service
                  </a>{" "}
                  apply.
                </p>
              </div>
            </div>
            {/* Contact Information */}
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="mb-6 text-3xl font-semibold text-gray-900">
                  Contact Information
                </h2>
                <div className="mb-6 flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-white">
                      <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        Address
                      </h3>
                      <p className="text-gray-700">
                        Marci Metzger - THE RIDGE REALTY GROUP
                        <br />
                        3190 HW-160, Suite F<br />
                        Pahrump, Nevada 89048, United States
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-white">
                      <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        Phone
                      </h3>
                      <p className="text-gray-700">(206) 919-6886</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-white">
                      <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        Office Hours
                      </h3>
                      <p className="text-gray-700">
                        Open daily: 8:00 am - 7:00 pm
                      </p>
                      <p className="mt-1 text-sm text-gray-600">
                        Appointments outside office hours available upon
                        request. Just call!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <button className="flex items-center justify-center gap-3 rounded-2xl bg-gray-900 px-6 py-3 text-lg font-medium text-white transition hover:bg-gray-700">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  Call Now
                </button>

                <button className="flex items-center justify-center gap-3 rounded-2xl border-2 border-gray-900 bg-white px-6 py-3 text-lg font-medium text-gray-900 transition hover:bg-gray-900 hover:text-white">
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Message on WhatsApp
                </button>

                <button className="flex items-center justify-center gap-3 rounded-2xl border-2 border-gray-900 bg-white px-6 py-3 text-lg font-medium text-gray-900 transition hover:bg-gray-900 hover:text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-300 px-5">
        <div className="bg-white w-full h-full rounded-3xl flex justify-center overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25757.184733900925!2d-115.99208789690934!3d36.199439427774706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c639760f7b12f3%3A0xa05207dd285dc73c!2sTHE%20RIDGE%20REALTY%20GROUP!5e0!3m2!1sen!2sph!4v1761240921432!5m2!1sen!2sph"
            width={1900}
            height={500}
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}

export default App;
