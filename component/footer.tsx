import Link from "next/link";
import { SiInstagram, SiGmail } from "react-icons/si";
import Image from "next/image";

const Footer = () => {
  return (
    <>
      <footer className="bg-white border-t px-20 border-t-green-500">
        <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
          <div className="md:flex md:justify-between">
            <div className="mb-6 md:mb-0">
              <Link
                href="/"
                className="flex justify-center md:justify-start items-center gap-6"
              >
                <Image src={"/logo.png"} alt="Logo" width={100} height={100} />
              </Link>
              <h2 className="text-center md:text-start font-bold mt-4 md:text-2xl text-xl text-black max-w-lg">
                Carent
              </h2>
              <p className="text-center md:text-start text-sm text-gray-500">
                Your trusted partner for car rentals
              </p>
            </div>
            <div className="grid grid-cols-2 justify-items-center gap-8">
              <div>
                <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase ">
                  Navigation
                </h2>
                <ul className="text-gray-500 font-medium space-y-3">
                  <li>
                    <Link href={"/"} className="hover:underline">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href={"/about"} className="hover:underline">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href={"/car"} className="hover:underline">
                      Car
                    </Link>
                  </li>
                  <li>
                    <Link href={"/contact"} className="hover:underline">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase ">
                  Contact Us
                </h2>
                <ul className="text-gray-500  font-medium">
                  <li className="mb-4">
                    <a
                      href="https://instagram.com/hmif.itk"
                      target="blank"
                      className="hover:underline flex items-center gap-1"
                    >
                      <SiInstagram />
                      @carent.id
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:hmif@itk.ac.id"
                      target="blank"
                      className="hover:underline flex items-center gap-1"
                    >
                      <SiGmail /> admin@carent.id
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <hr className="my-6 border-gray-200 sm:mx-auto lg:my-8" />
          <div className="text-center">
            <span className="text-sm text-gray-500 sm:text-center ">
              © 2025{" "}
              <Link href="/" className="hover:underline">
                Carent
              </Link>
              . All Rights Reserved.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
