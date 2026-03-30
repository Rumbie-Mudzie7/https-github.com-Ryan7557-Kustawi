import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faLinkedin, faXTwitter, faTiktok } from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <footer className="bg-[hsl(32_100%_25%)] text-primary-foreground border-t border-border py-6">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="flex flex-col gap-4">
            <Link to="/" className="inline-block w-fit">
              <img
                src="/logo.png"
                alt="Kustawi Institute of Technology"
                className="h-32 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-primary-foreground/70">
              Bridging the digital skills gap. Empowering previously disadvantaged talent.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <FontAwesomeIcon icon={faFacebook} className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <FontAwesomeIcon icon={faInstagram} className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/company/kustawi-institute-of-technology/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <FontAwesomeIcon icon={faLinkedin} className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <FontAwesomeIcon icon={faXTwitter} className="w-5 h-5" />
              </a>
              <a href="https://www.tiktok.com/@kustawi6?_r=1&_t=ZS-94ni0wgQQ8W" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <FontAwesomeIcon icon={faTiktok} className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/programs" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Programs</Link></li>
              <li><Link to="/admissions" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Admissions</Link></li>
              <li><Link to="/resources" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Resources</Link></li>
              <li><Link to="/shop" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Shop</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-4">Support</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Contact</Link></li>
              <li><Link to="/news" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">News & Updates</Link></li>
              <li><Link to="/admissions#faqs" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">FAQs</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary" />
                <span className="text-sm text-primary-foreground/70">Chitungwiza</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-secondary" />
                <div className="flex flex-col text-sm text-primary-foreground/70">
                  <span>+263 777 996 402</span>
                  <span>+27 83 708 2515</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-secondary" />
                <span className="text-sm text-primary-foreground/70">info@kit.ac.zw</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-6 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} Kustawi Institute of Technology. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
