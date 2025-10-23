import "./App.css";
import UIIcon from "./assets/UI";
import Images from "./assets/images";

function App() {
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

      <section className="font-manrope flex min-h-screen flex-col bg-gray-300 px-8"></section>
    </main>
  );
}

export default App;
