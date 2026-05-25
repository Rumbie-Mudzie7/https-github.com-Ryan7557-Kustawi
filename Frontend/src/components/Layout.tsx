import Navbar from "./Navbar";
import Footer from "./Footer";
import { FloatingChatWidget } from "./ChatWidget";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col font-body">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingChatWidget />
    </div>
  );
};

export default Layout;
