"use client";

import { useState } from "react";
import { IoClose, IoMenu } from "react-icons/io5";
import clsx from "clsx";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useSession, signOut } from "next-auth/react";

const Navlink = () => {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center p-2 justify-center text-sm text-gray-500 rounded-md md:hidden hover:bg-gray-100"
      >
        {open ? <IoClose className="size-8" /> : <IoMenu className="size-8" />}
      </button>
      <div
        className={clsx("w-full md:block md:w-auto", open ? "block" : "hidden")}
      >
        <ul className="flex flex-col font-semibold text-sm p-4 mt-4 rounded-sm md:flex-row md:items-center md:space-x-10 md:mt-0 md:p-0 bg-white">
          <li>
            <Link
              href={"/"}
              className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-md md:hover:bg-transparent md:p-0"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href={"/about"}
              className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-md md:hover:bg-transparent md:p-0"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href={"/car"}
              className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-md md:hover:bg-transparent md:p-0"
            >
              Car
            </Link>
          </li>
          <li>
            <Link
              href={"/contact"}
              className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-md md:hover:bg-transparent md:p-0"
            >
              Contact
            </Link>
          </li>
          {session && (
            <>
              <li>
                <Link
                  href={"/myrent"}
                  className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-md md:hover:bg-transparent md:p-0"
                >
                  My Rent
                </Link>
              </li>
              {session.user.role === "admin" && (
                <li>
                  <Link
                    href={"/admin/dashboard"}
                    className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-md md:hover:bg-transparent md:p-0"
                  >
                    Dashboard
                  </Link>
                </li>
              )}
            </>
          )}
          {session ? (
            <li className="pt-4 md:pt-0">
              <Button onClick={() => signOut()} variant={"destructive"}>
                Logout
              </Button>
            </li>
          ) : (
            <li className="pt-4 md:pt-0">
              <Link href={"/login"}>
                <Button>Login</Button>
              </Link>
            </li>
          )}
        </ul>
      </div>
    </>
  );
};

export default Navlink;
