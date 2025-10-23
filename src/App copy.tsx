import "./App.css";
import HomePageImg from "./assets/images/HomePage.jpg";
import LogoImg from "./assets/UI/logo.png";
import Profile2Img from "./assets/UI/profile2.webp";
import FBIcon from "./assets/UI/facebook.svg?react";
import IGIcon from "./assets/UI/instagram.svg?react";
import LinkedInIcon from "./assets/UI/linkedin.svg?react";
import YelpIcon from "./assets/UI/yelp.svg?react";
import MenuIcon from "./assets/UI/menu.svg?react";
import ClientIcon from "./assets/UI/client.svg?react";
import SalesIcon from "./assets/UI/sales.svg?react";

function App() {
  return (
    <>
      <section className="font-manrope h-screen overflow-hidden bg-gray-300">
        <div className="box-border grid h-full w-full grid-rows-[10%_1fr_10%] gap-4 p-5">
          {/* Header */}
          <div className="flex items-center justify-between overflow-hidden rounded-full bg-white p-2 px-8">
            {/* Menu Bar*/}
            <button className="flex cursor-pointer flex-row items-center justify-center gap-1 text-gray-900 hover:text-gray-600">
              <MenuIcon className="h-10 w-10" />
              <p className="text-3xl font-light">MENU</p>
            </button>
            {/* Center Logo*/}
            <div className="absolute left-1/2 -translate-x-1/2 transform">
              <img className="h-12 object-contain" src={LogoImg} alt="" />
            </div>
            {/* Contact  */}
            <div className="rounded-full border px-4 py-1 text-3xl font-light text-gray-900">
              CONTACT
            </div>
          </div>

          {/* Body */}
          <div className="grid grid-cols-[50%_1fr] gap-5 overflow-hidden rounded-3xl bg-white p-7">
            {/* Left Body */}
            <div className="flex h-full flex-col justify-between py-5">
              {/* Greetings */}
              <h1 className="text-7xl font-medium text-gray-700">
                Pahrump’s Trusted <br />
                Realtor for Nearly <br />
                <span className="text-gray-900">3 Decades</span>
              </h1>
              {/* Achievements */}
              <div className="flex gap-20">
                <div className="flex flex-col items-center justify-start rounded-3xl text-gray-900">
                  <ClientIcon className="mb-7 h-10 w-10" />
                  <p className="max-w-[180px] text-center text-xl font-medium">
                    Helped nearly 90 clients in 2021
                  </p>
                </div>
                <div className="flex flex-col items-center justify-start rounded-3xl text-gray-900">
                  <SalesIcon className="mb-7 h-10 w-10" />
                  <p className="max-w-[180px] text-center text-xl font-medium">
                    Closed 28.5 million in sales
                  </p>
                </div>
              </div>
            </div>
            {/* Right Body*/}
            <div className="relative h-full overflow-hidden rounded-3xl">
              {/* Background */}
              <img
                className="absolute inset-0 h-full w-full object-cover"
                src={HomePageImg}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"></div>
              {/* Content Inside*/}
              <div className="relative z-10 flex h-full flex-col items-end justify-end p-8">
                <img className="h-40 w-40 rounded-full" src={Profile2Img} />
                <h1 className="text-4xl font-bold text-white">MARCI METZGER</h1>
                <p className="text-white">THE RIDGE REALITY GROUP</p>
                {/* <button className="bg-white text-gray-900 rounded-full px-2 py-1">CALL NOW</button> */}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex h-full w-full flex-row items-center justify-between gap-5">
            <button className="flex h-full flex-1 cursor-pointer items-center justify-center gap-3 rounded-3xl bg-white p-3 px-5 text-3xl text-gray-900 transition-colors duration-300 ease-in-out hover:bg-gray-900 hover:text-white">
              <FBIcon className="h-8 w-8" />
              <span>Facebook</span>
            </button>
            <button className="flex h-full flex-1 cursor-pointer items-center justify-center gap-3 rounded-3xl bg-white p-3 px-5 text-3xl text-gray-900 transition-colors duration-300 ease-in-out hover:bg-gray-900 hover:text-white">
              <IGIcon className="h-8 w-8" />
              <span>Instagram</span>
            </button>
            <button className="flex h-full flex-1 cursor-pointer items-center justify-center gap-3 rounded-3xl bg-white p-3 px-5 text-3xl text-gray-900 transition-colors duration-300 ease-in-out hover:bg-gray-900 hover:text-white">
              <LinkedInIcon className="h-8 w-8" />
              <span>LinkedIn</span>
            </button>
            <button className="flex h-full flex-1 cursor-pointer items-center justify-center gap-3 rounded-3xl bg-white p-3 px-5 text-3xl text-gray-900 transition-colors duration-300 ease-in-out hover:bg-gray-900 hover:text-white">
              <YelpIcon className="h-8 w-8" />
              <span>Yelp</span>
            </button>
          </div>
        </div>
      </section>

      <section className="h-screen bg-gray-300">
        <div className="bg-white h-full"></div>
      </section>
    </>
  );
}

export default App;
