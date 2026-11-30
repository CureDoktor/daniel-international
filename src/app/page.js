import Academy from "./components/Academy";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="lab-grid lab-grid-fade pointer-events-none absolute inset-x-0 top-0 h-[900px]" />
      <Navbar />
      <div className="relative m-auto max-w-7xl items-center px-4 pb-24 md:px-6">
        <Academy />
      </div>
      <Footer />
    </div>
  );
}
