import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    closeMobileMenu();
  };

  const goHome = () => {
    navigate("/");
    closeMobileMenu();
  };

  const goAnalytics = () => {
    navigate("/dashboard/analytics");
    closeMobileMenu();
  };

  const goLogin = () => {
    navigate("/login");
    closeMobileMenu();
  };

  const goSignup = () => {
    navigate("/signup");
    closeMobileMenu();
  };

  return (
    <nav
      className="
        fixed
        top-0
        z-[1000]
        w-full
        bg-[#02010A]
        px-4
        py-5
        sm:px-6
        sm:py-6
        lg:px-10
        lg:py-7
        xl:px-12
      "
      style={{
        fontFamily: '"Times New Roman", Times, serif',
      }}
    >
      {/* =====================================================
          MAIN NAVBAR
      ===================================================== */}

      <div
        className="
          mx-auto
          flex
          min-h-[15px]
          w-full
          max-w-none
          items-center
          rounded-md
          border
          border-purple-400/15
          bg-[#100B1C]/95
          px-2
          shadow-[0_5px_20px_rgba(0,0,0,0.4)]
          backdrop-blur-2xl
          sm:min-h-[17px]
          sm:px-3
          lg:min-h-[19px]
          lg:px-4
          xl:min-h-[21px]
          xl:px-5
        "
      >
        {/* =====================================================
            LOGO - LEFT
        ===================================================== */}

        <button
          type="button"
          onClick={goHome}
          className="
            group
            shrink-0
            text-left
          "
        >
          <div
            className="
              translate-x-[30px]
              whitespace-nowrap
              text-[27px]
              font-bold
              tracking-[0.08em]
              text-white
              transition-all
              duration-300
              group-hover:text-purple-100
              sm:text-[29px]
              lg:text-[31px]
            "
          >
            ABEXUS
            <span className="text-purple-400">AI</span>
          </div>

          <div
            className="
              mt-1
              translate-x-[30px]
              whitespace-nowrap
              text-[9px]
              tracking-[0.2em]
              text-slate-500
              sm:text-[10px]
            "
          >
            AI POWERED DATA ANALYTICS
          </div>
        </button>

        {/* =====================================================
            DESKTOP NAVIGATION - CENTER
        ===================================================== */}

        <div
          className="
            ml-auto
            hidden
            translate-x-[200px]
            items-center
            gap-12
            md:flex
            lg:gap-14
            xl:gap-16
          "
        >
          {/* HOME */}

          <button
            type="button"
            onClick={goHome}
            className="
              group
              relative
              whitespace-nowrap
              px-2
              py-3
              text-[16px]
              font-medium
              text-purple-400
              transition-all
              duration-300
              lg:text-[17px]
            "
          >
            Home

            <span
              className="
                absolute
                bottom-1
                left-1/2
                h-[2px]
                w-6
                -translate-x-1/2
                rounded-full
                bg-purple-400
                shadow-[0_0_12px_rgba(168,85,247,0.8)]
              "
            />
          </button>

          {/* ANALYTICS */}

          <button
            type="button"
            onClick={goAnalytics}
            className="
              group
              relative
              whitespace-nowrap
              px-2
              py-3
              text-[16px]
              font-medium
              text-slate-300
              transition-all
              duration-300
              hover:text-purple-400
              lg:text-[17px]
            "
          >
            Analytics

            <span
              className="
                absolute
                bottom-1
                left-1/2
                h-[2px]
                w-0
                -translate-x-1/2
                rounded-full
                bg-purple-400
                transition-all
                duration-300
                group-hover:w-6
              "
            />
          </button>

          {/* FEATURES */}

          <button
            type="button"
            onClick={() => scrollToSection("features")}
            className="
              group
              relative
              whitespace-nowrap
              px-2
              py-3
              text-[16px]
              font-medium
              text-slate-300
              transition-all
              duration-300
              hover:text-purple-400
              lg:text-[17px]
            "
          >
            Features

            <span
              className="
                absolute
                bottom-1
                left-1/2
                h-[2px]
                w-0
                -translate-x-1/2
                rounded-full
                bg-purple-400
                transition-all
                duration-300
                group-hover:w-6
              "
            />
          </button>

          {/* PRICING */}

          <button
            type="button"
            onClick={() => scrollToSection("pricing")}
            className="
              group
              relative
              whitespace-nowrap
              px-2
              py-3
              text-[16px]
              font-medium
              text-slate-300
              transition-all
              duration-300
              hover:text-purple-400
              lg:text-[17px]
            "
          >
            Pricing

            <span
              className="
                absolute
                bottom-1
                left-1/2
                h-[2px]
                w-0
                -translate-x-1/2
                rounded-full
                bg-purple-400
                transition-all
                duration-300
                group-hover:w-6
              "
            />
          </button>

          {/* REVIEWS */}

          <button
            type="button"
            onClick={() => scrollToSection("testimonials")}
            className="
              group
              relative
              whitespace-nowrap
              px-2
              py-3
              text-[16px]
              font-medium
              text-slate-300
              transition-all
              duration-300
              hover:text-purple-400
              lg:text-[17px]
            "
          >
            Reviews

            <span
              className="
                absolute
                bottom-1
                left-1/2
                h-[2px]
                w-0
                -translate-x-1/2
                rounded-full
                bg-purple-400
                transition-all
                duration-300
                group-hover:w-6
              "
            />
          </button>

          {/* CONTACT */}

          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="
              group
              relative
              whitespace-nowrap
              px-2
              py-3
              text-[16px]
              font-medium
              text-slate-300
              transition-all
              duration-300
              hover:text-purple-400
              lg:text-[17px]
            "
          >
            Contact

            <span
              className="
                absolute
                bottom-1
                left-1/2
                h-[2px]
                w-0
                -translate-x-1/2
                rounded-full
                bg-purple-400
                transition-all
                duration-300
                group-hover:w-6
              "
            />
          </button>
        </div>

        {/* =====================================================
            AUTH BUTTONS - RIGHT SIDE
        ===================================================== */}

        <div
          className="
            ml-auto
            hidden
            translate-x-[370px]
            items-center
            gap-4
            md:flex
            lg:gap-5
            xl:gap-6
          "
        >
          {/* LOGIN */}

          <button
            type="button"
            onClick={goLogin}
            className="
              flex
              min-w-25
              items-center
              justify-center
              whitespace-nowrap
              rounded-xl
              border
              border-purple-300/30
              bg-gradient-to-r
              from-purple-600
              via-purple-500
              to-violet-600
              px-4
              py-3
              text-[17px]
              font-semibold
              text-white
              shadow-[0_0_25px_rgba(168,85,247,0.18)]
              transition-all
              duration-300
              hover:scale-[1.03]
              hover:from-purple-500
              hover:via-purple-400
              hover:to-violet-500
              hover:shadow-[0_0_35px_rgba(168,85,247,0.3)]
            "
          >
            Login
          </button>

          {/* GET STARTED */}

          <button
            type="button"
            onClick={goSignup}
            className="
              flex
              min-w-35
              items-center
              justify-center
              whitespace-nowrap
              rounded-xl
              border
              border-purple-300/30
              bg-gradient-to-r
              from-purple-600
              via-purple-500
              to-violet-600
              px-7
              py-3.5
              text-[17px]
              font-semibold
              text-white
              shadow-[0_0_25px_rgba(168,85,247,0.18)]
              transition-all
              duration-300
              hover:scale-[1.03]
              hover:from-purple-500
              hover:via-purple-400
              hover:to-violet-500
              hover:shadow-[0_0_35px_rgba(168,85,247,0.3)]
            "
          >
            Get Started
          </button>
        </div>

        {/* =====================================================
            MOBILE MENU BUTTON
        ===================================================== */}

        <button
          type="button"
          onClick={() =>
            setMobileMenuOpen((previous) => !previous)
          }
          className="
            ml-auto
            flex
            h-12
            w-12
            shrink-0
            items-center
            justify-center
            rounded-xl
            border
            border-purple-400/20
            bg-white/[0.025]
            text-slate-300
            transition-all
            duration-300
            hover:border-purple-400/50
            hover:bg-purple-400/[0.06]
            hover:text-purple-300
            md:hidden
          "
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* =====================================================
          MOBILE MENU
      ===================================================== */}

      {mobileMenuOpen && (
        <div
          className="
            mx-4
            mt-3
            overflow-hidden
            rounded-2xl
            border
            border-purple-400/10
            bg-[#100B1C]/98
            shadow-[0_20px_70px_rgba(0,0,0,0.5)]
            backdrop-blur-2xl
            sm:mx-6
            md:hidden
          "
        >
          <div className="px-5 py-6">
            <div className="flex flex-col gap-2">

              {/* HOME */}

              <button
                type="button"
                onClick={goHome}
                className="
                  rounded-xl
                  px-5
                  py-4
                  text-left
                  text-[16px]
                  font-medium
                  text-purple-400
                  transition-all
                  hover:bg-purple-400/[0.06]
                "
              >
                Home
              </button>

              {/* ANALYTICS */}

              <button
                type="button"
                onClick={goAnalytics}
                className="
                  rounded-xl
                  px-5
                  py-4
                  text-left
                  text-[16px]
                  font-medium
                  text-slate-300
                  transition-all
                  hover:bg-purple-400/[0.06]
                  hover:text-purple-400
                "
              >
                Analytics
              </button>

              {/* FEATURES */}

              <button
                type="button"
                onClick={() => scrollToSection("features")}
                className="
                  rounded-xl
                  px-5
                  py-4
                  text-left
                  text-[16px]
                  font-medium
                  text-slate-300
                  transition-all
                  hover:bg-purple-400/[0.06]
                  hover:text-purple-400
                "
              >
                Features
              </button>

              {/* PRICING */}

              <button
                type="button"
                onClick={() => scrollToSection("pricing")}
                className="
                  rounded-xl
                  px-5
                  py-4
                  text-left
                  text-[16px]
                  font-medium
                  text-slate-300
                  transition-all
                  hover:bg-purple-400/[0.06]
                  hover:text-purple-400
                "
              >
                Pricing
              </button>

              {/* REVIEWS */}

              <button
                type="button"
                onClick={() => scrollToSection("testimonials")}
                className="
                  rounded-xl
                  px-5
                  py-4
                  text-left
                  text-[16px]
                  font-medium
                  text-slate-300
                  transition-all
                  hover:bg-purple-400/[0.06]
                  hover:text-purple-400
                "
              >
                Reviews
              </button>

              {/* CONTACT */}

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="
                  rounded-xl
                  px-5
                  py-4
                  text-left
                  text-[16px]
                  font-medium
                  text-slate-300
                  transition-all
                  hover:bg-purple-400/[0.06]
                  hover:text-purple-400
                "
              >
                Contact
              </button>
            </div>

            {/* =================================================
                MOBILE AUTH
            ================================================= */}

            <div
              className="
                mt-5
                grid
                grid-cols-2
                gap-4
                border-t
                border-white/[0.08]
                pt-5
              "
            >
              <button
                type="button"
                onClick={goLogin}
                className="
                  flex
                  items-center
                  justify-center
                  whitespace-nowrap
                  rounded-xl
                  border
                  border-purple-400/20
                  px-4
                  py-3.5
                  text-[16px]
                  font-medium
                  text-slate-300
                  transition-all
                  hover:border-purple-400/50
                  hover:text-purple-300
                "
              >
                Login
              </button>

              <button
                type="button"
                onClick={goSignup}
                className="
                  flex
                  items-center
                  justify-center
                  whitespace-nowrap
                  rounded-xl
                  bg-gradient-to-r
                  from-purple-600
                  to-violet-600
                  px-4
                  py-3.5
                  text-[16px]
                  font-semibold
                  text-white
                  shadow-[0_0_25px_rgba(168,85,247,0.18)]
                "
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}