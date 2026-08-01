import {
  Search,
  Bell,
  ChevronDown,
  Menu,
} from "lucide-react";

import { useState } from "react";


type TopbarProps = {
  setOpen: (value: boolean) => void;
};


export default function Topbar({
  setOpen,
}: TopbarProps) {

  const [openProfile, setOpenProfile] = useState(false);


  return (
    <header
      className="
        fixed
        left-0
        right-0
        top-0
        z-40
        flex
        h-20
        items-center
        justify-between
        border-b
        border-white/10
        bg-[#050816]/80
        px-6
        text-white
        backdrop-blur-xl

        md:left-64
      "
    >


      {/* Mobile Menu Button */}

      <button
        onClick={() => setOpen(true)}
        className="
          md:hidden
          rounded-lg
          bg-white/10
          p-2
        "
      >
        <Menu size={25} />
      </button>



      {/* Search */}

      <div
        className="
          hidden
          items-center
          gap-3
          rounded-xl
          bg-white/10
          px-4
          py-2

          md:flex
        "
      >

        <Search size={20} />

        <input
          type="text"
          placeholder="Search analytics..."
          className="
            w-64
            bg-transparent
            text-white
            outline-none
            placeholder:text-gray-400
          "
        />

      </div>




      {/* Right Section */}

      <div
        className="
          flex
          items-center
          gap-4
          ml-auto
        "
      >


        {/* Notification */}

        <button
          className="
            relative
            rounded-full
            bg-white/10
            p-3
            hover:bg-white/20
          "
        >

          <Bell size={20} />


          <span
            className="
              absolute
              right-2
              top-2
              h-2
              w-2
              rounded-full
              bg-cyan-400
            "
          />

        </button>




        {/* Profile */}

        <div className="relative">


          <button
            onClick={() =>
              setOpenProfile(!openProfile)
            }
            className="
              flex
              items-center
              gap-3
              rounded-xl
              bg-white/10
              px-3
              py-2
            "
          >


            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                bg-cyan-500
                font-bold
              "
            >
              A
            </div>


            <div className="hidden text-left md:block">

              <p className="font-semibold">
                Akash
              </p>

              <p className="text-xs text-gray-400">
                Admin
              </p>

            </div>


            <ChevronDown size={18}/>


          </button>




          {/* Dropdown */}

          {openProfile && (

            <div
              className="
                absolute
                right-0
                mt-3
                w-48
                rounded-xl
                border
                border-white/10
                bg-[#111827]
                p-3
              "
            >

              <p
                className="
                  cursor-pointer
                  rounded-lg
                  p-2
                  hover:bg-white/10
                "
              >
                Profile
              </p>


              <p
                className="
                  cursor-pointer
                  rounded-lg
                  p-2
                  hover:bg-white/10
                "
              >
                Settings
              </p>


              <p
                className="
                  cursor-pointer
                  rounded-lg
                  p-2
                  text-red-400
                  hover:bg-white/10
                "
              >
                Logout
              </p>


            </div>

          )}


        </div>


      </div>


    </header>
  );
}