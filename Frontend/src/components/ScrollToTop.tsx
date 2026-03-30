import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        // If there's no hash, scroll to top
        if (!hash) {
            window.scrollTo(0, 0);
        } else {
            // If there is a hash, scroll to the element after a short delay
            // to account for any page transitions or rendering
            setTimeout(() => {
                const id = hash.replace("#", "");
                const element = document.getElementById(id);
                if (element) {
                    const offset = 100; // Account for the sticky navbar height
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.scrollY - offset;

                    window.scrollTo({
                         top: offsetPosition,
                         behavior: "smooth"
                    });
                }
            }, 500);
        }
    }, [pathname, hash]);

    return null;
};

export default ScrollToTop;
