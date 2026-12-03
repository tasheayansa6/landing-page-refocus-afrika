import AnnouncementBanner from "./AnnouncementBanner";
import Footer from "./Footer";
import Header from "./Header";
import ScrollToHash from "./ScrollToHash";

export default function SiteShell({ children }) {
  return (
    <>
      <AnnouncementBanner />
      <Header />
      <main className="w-full pt-[117px] sm:pt-[121px] bg-surface min-h-screen">{children}</main>
      <Footer />
      <ScrollToHash />
    </>
  );
}
