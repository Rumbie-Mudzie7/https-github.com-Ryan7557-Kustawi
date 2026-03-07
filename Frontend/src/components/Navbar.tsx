import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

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
    <nav className="bg-secondary sticky top-0 z-50 shadow-lg">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="Kustawi Institute of Technology"
            className="h-32 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center">
          <NavigationMenu>
            <NavigationMenuList className="flex gap-1 relative">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.label} className="relative">
                  {item.children ? (
                    <>
                      <NavigationMenuTrigger
                        className={`bg-transparent text-primary-foreground/80 hover:text-primary-foreground hover:bg-accent data-[state=open]:text-primary-foreground data-[state=open]:bg-accent/80 transition-colors ${location.pathname === item.path
                          ? "bg-accent/20 text-accent font-bold"
                          : ""
                          }`}
                      >
                        {item.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="absolute top-full left-0 mt-2 z-50">
                        <ul className="w-56 p-2 bg-popover rounded-lg shadow-xl border border-border">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <NavigationMenuLink asChild>
                                <Link
                                  to={child.path}
                                  className="block px-4 py-2 text-sm text-popover-foreground hover:bg-accent hover:text-primary-foreground transition-colors rounded-md"
                                >
                                  {child.label}
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <Link to={item.path}>
                      <NavigationMenuLink
                        className={`${navigationMenuTriggerStyle()} bg-transparent text-primary-foreground/80 hover:text-primary-foreground hover:bg-accent transition-colors ${location.pathname === item.path
                          ? "bg-accent/20 text-accent font-bold"
                          : ""
                          }`}
                      >
                        {item.label}
                      </NavigationMenuLink>
                    </Link>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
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
        <div className="lg:hidden bg-secondary border-t border-primary-light/20 max-h-[80vh] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between">
                <Link
                  to={item.path}
                  onClick={() => !item.children && setMobileOpen(false)}
                  className={`block px-4 py-3 text-sm font-medium flex-1 transition-colors ${location.pathname === item.path
                    ? "text-accent bg-accent/10"
                    : "text-primary-foreground/80 hover:bg-accent hover:text-primary-foreground"
                    }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === item.label ? null : item.label
                      )
                    }
                    className="px-4 py-3 text-primary-foreground/60 w-12 flex justify-center items-center"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${openDropdown === item.label ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                )}
              </div>
              {item.children && openDropdown === item.label && (
                <div className="bg-secondary/80 pl-6">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.path}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-2 text-sm transition-colors ${location.pathname === child.path
                        ? "text-accent font-bold"
                        : "text-primary-foreground/60 hover:bg-accent hover:text-primary-foreground"
                        }`}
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
