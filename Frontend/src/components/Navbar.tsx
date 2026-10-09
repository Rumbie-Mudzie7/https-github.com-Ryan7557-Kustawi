import { useState, forwardRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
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
import { useAppStore } from "@/store";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/animate-ui/components/radix/dropdown-menu";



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
      { label: "Youth Development", path: "/programs#software" },
      { label: "Student Development Programme (Core Focus)", path: "/programs#datascience" },
      { label: "Train-The-Trainer Programme", path: "/programs#cloud" },
      { label: "Digital Workforce Empowerment Programme", path: "/programs#networking" },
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
  { label: "Team", path: "/team" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const { isMobileMenuOpen, setIsMobileMenuOpen } = useAppStore();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm border-b border-border">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <img
            src="/logo.png"
            alt="Kustawi Institute of Technology"
            className="h-24 w-auto object-contain"
          />
          <span className="font-display font-bold text-xl tracking-tight text-primary leading-tight">Kustawi Institute of Technology</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center">
          <NavigationMenu>
            <NavigationMenuList className="flex gap-1 relative">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.label} className="relative">
                  {item.children ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          className={`group flex items-center gap-1 bg-transparent text-primary font-medium hover:text-secondary hover:bg-secondary/10 data-[state=open]:text-secondary data-[state=open]:bg-secondary/10 transition-colors px-4 py-2 rounded-md text-sm outline-none focus:outline-none ${location.pathname === item.path
                            ? "bg-secondary/10 text-secondary font-bold"
                            : ""
                            }`}
                        >
                          {item.label}
                          <ChevronDown className="w-4 h-4 ml-1 opacity-70 transition-transform duration-300 group-hover:translate-y-0.5 group-data-[state=open]:rotate-180 group-data-[state=open]:translate-y-0" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="start"
                        sideOffset={8}
                        highlightClassName="bg-secondary/10"
                        className="w-56 p-1.5 bg-popover/95 backdrop-blur-md rounded-xl shadow-xl border border-border z-50"
                      >
                        {item.children.map((child) => (
                          <DropdownMenuItem
                            key={child.label}
                            onSelect={() => navigate(child.path)}
                            className="block px-3 py-2 text-sm text-primary focus:bg-transparent focus:text-secondary hover:text-secondary transition-colors rounded-lg cursor-pointer outline-none focus:outline-none focus:ring-0"
                          >
                            {child.label}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <Link to={item.path}>
                      <NavigationMenuLink
                        className={`${navigationMenuTriggerStyle()} bg-transparent text-primary font-medium hover:text-secondary hover:bg-secondary/10 transition-colors ${location.pathname === item.path
                          ? "bg-secondary/10 text-secondary font-bold"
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
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-primary p-2 hover:bg-secondary/10 rounded-md transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-border max-h-[calc(100vh-80px)] overflow-y-auto shadow-lg">
          {navItems.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between">
                <Link
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 text-sm font-medium flex-1 transition-colors ${location.pathname === item.path
                    ? "text-secondary bg-secondary/10"
                    : "text-primary hover:bg-secondary/10 hover:text-secondary"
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
                    className="px-4 py-3 text-primary w-12 flex justify-center items-center hover:bg-secondary/10 hover:text-secondary transition-colors"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${openDropdown === item.label ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                )}
              </div>
              {item.children && openDropdown === item.label && (
                <div className="bg-muted/30 pl-6 border-l-2 border-secondary/20 ml-4 mb-2">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block px-4 py-2 text-sm transition-colors ${location.pathname === child.path
                        ? "text-secondary font-bold"
                        : "text-primary hover:bg-secondary/10 hover:text-secondary"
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
