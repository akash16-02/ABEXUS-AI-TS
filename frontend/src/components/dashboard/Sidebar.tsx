import {
  LayoutDashboard,
  BarChart3,
  FileText,
  Settings,
  X,
} from "lucide-react";


type SidebarProps = {
  open: boolean;
  setOpen: (value: boolean) => void;
};


export default function Sidebar({
  open,
  setOpen,
}: SidebarProps) {


  const menu = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Analytics",
      icon: BarChart3,
    },
    {
      name: "Reports",
      icon: FileText,
    },
    {
      name: "Settings",
      icon: Settings,
    },
  ];


  return (
    <aside
      className={`
        fixed
        left-0
        top-0
        z-50
        h-screen
        w-64
        border-r
        border-white/10
        bg-[#050816]
        p-6
        text-white
        transition-transform
        duration-300

        ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }

        md:translate-x-0
      `}
    >


      {/* Mobile Close */}

      <button
        onClick={() => setOpen(false)}
        className="
          absolute
          right-5
          top-5
          md:hidden
        "
      >

        <X size={25}/>

      </button>



      {/* Logo */}

      <h1 className="text-3xl font-bold">

        ABEXUS
        <span className="text-cyan-400">
          AI
        </span>

      </h1>



      {/* Menu */}

      <nav className="mt-10 space-y-3">


        {menu.map((item)=>{

          const Icon=item.icon;


          return (

            <div
              key={item.name}
              className="
                flex
                cursor-pointer
                items-center
                gap-4
                rounded-xl
                p-3
                text-gray-300
                hover:bg-white/10
                hover:text-cyan-400
              "
            >

              <Icon size={22}/>

              {item.name}

            </div>

          );

        })}


      </nav>


    </aside>
  );
}