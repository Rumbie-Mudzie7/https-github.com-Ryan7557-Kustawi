import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  {
    label: "About Us",
    path: "/about",
    children: [
      { label: "Mission & Vision", path: "/about#mission" },
      { label: "Faculty Profiles", path: "/about#faculty" },
      { label: "Industry Partnerships", path: "/about#partnerships" },
    ],
  },
  {
    label: "Programs",
    path: "/programs",
    children: [
      { label: "Software Development", path: "/programs#software" },
      { label: "Data Science", path: "/programs#datascience" },
      { label: "RPA & Automation", path: "/programs#rpa" },
      { label: "Cloud & AI", path: "/programs#cloud" },
      { label: "Networking & Security", path: "/programs#networking" },
      { label: "Certification Pathways", path: "/programs#certifications" },
    ],
  },
  {
    label: "Admissions",
    path: "/admissions",
    children: [
      { label: "Application Form", path: "/admissions#apply" },
      { label: "Requirements", path: "/admissions#requirements" },
      { label: "FAQs", path: "/admissions#faqs" },
    ],
  },
  { label: "Shop", path: "/shop" },
  {
    label: "Resources",
    path: "/resources",
    children: [
      { label: "Curriculum Maps", path: "/resources#curriculum" },
      { label: "Virtual Labs", path: "/resources#labs" },
      { label: "Virtual Library", path: "/resources#library" },
      { label: "External Links", path: "/resources#links" },
    ],
  },
  {
    label: "News & Updates",
    path: "/news",
    children: [
      { label: "Announcements", path: "/news#announcements" },
      { label: "Industry Trends", path: "/news#trends" },
      { label: "Alumni Success Stories", path: "/news#alumni" },
    ],
  },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  return (
    <nav className="bg-primary-dark sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="The Valley of Blessings"
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative group"
              onMouseEnter={() => setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                to={item.path}
                className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors text-primary-foreground/80 hover:text-accent hover:bg-accent/10 ${location.pathname === item.path ? "bg-accent/20 text-accent font-bold" : ""
                  }`}
              >
                {item.label}
                {item.children && <ChevronDown className="w-3 h-3" />}
              </Link>
              {item.children && openDropdown === item.label && (
                <div className="absolute top-full left-0 mt-0 w-56 bg-popover border border-border rounded-lg shadow-xl py-2 z-50">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.path}
                      className="block px-4 py-2 text-sm text-popover-foreground hover:bg-accent/10 hover:text-accent transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-primary-foreground p-2"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-primary-dark border-t border-primary-light/20 max-h-[80vh] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between">
                <Link
                  to={item.path}
                  onClick={() => !item.children && setMobileOpen(false)}
                  className={`block px-4 py-3 text-sm font-medium flex-1 transition-colors ${location.pathname === item.path ? "text-accent bg-accent/10" : "text-primary-foreground/80 hover:text-accent"}`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                    className="px-4 py-3 text-primary-foreground/60"
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`} />
                  </button>
                )}
              </div>
              {item.children && openDropdown === item.label && (
                <div className="bg-primary-dark/80 pl-6">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.path}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-2 text-sm transition-colors ${location.pathname === child.path ? "text-accent font-bold" : "text-primary-foreground/60 hover:text-accent"}`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
