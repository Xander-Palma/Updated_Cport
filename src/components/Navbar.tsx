import { useState } from "react";
import { NavLink } from "@/components/NavLink";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Journal", to: "/journal" },
  { label: "Certificates", to: "/certificates" },
  { label: "Gallery", to: "/photos" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-background/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <NavLink
            to="/"
            className="text-lg font-semibold tracking-tight text-slate-950"
            aria-label="Go to homepage"
          >
            Frank C.
          </NavLink>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="nav-link text-sm font-medium text-slate-700 transition-colors duration-200"
                activeClassName="nav-link-active"
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <button
            className="md:hidden text-slate-800"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="nav-link rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                activeClassName="nav-link-active"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

