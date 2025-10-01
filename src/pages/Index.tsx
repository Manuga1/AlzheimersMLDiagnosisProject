import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

const Index = () => {
  const [scrollY, setScrollY] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [showHeader, setShowHeader] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Show header after scrolling 100px
      if (window.scrollY > 100) {
        setShowHeader(true);
      } else {
        setShowHeader(false);
      }
      
      // Show button after scrolling 400px
      if (window.scrollY > 400) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate opacity and parallax effects based on scroll position
  const titleOpacity = Math.max(0, 1 - scrollY / 300);
  const titleTransform = scrollY * 0.5; // Parallax effect for title

  return (
    <>
      <Header visible={showHeader} />
      <main className="min-h-[200vh]">
        {/* Hero Section */}
        <section className="h-screen flex items-center justify-center sticky top-0">
          <div 
            className="text-center"
            style={{ transform: `translateY(${titleTransform}px)` }}
          >
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground px-4 transition-opacity duration-500"
              style={{ opacity: titleOpacity }}
            >
              Do You have Alzheimer's?
            </h1>
            <p
              className="text-xl md:text-2xl text-muted-foreground mt-6 italic transition-opacity duration-500"
              style={{ opacity: titleOpacity }}
            >
              (scroll)
            </p>
          </div>
        </section>

        {/* Button Section */}
        <section className="fixed inset-0 flex items-center justify-center pointer-events-none">
          <Link
            to="/test"
            className={`text-3xl md:text-5xl font-bold text-foreground transition-all duration-1000 pointer-events-auto hover:opacity-70 hover:scale-105 relative group ${
              showButton ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            Take the Test
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-foreground transform scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
          </Link>
        </section>
      </main>
    </>
  );
};

export default Index;
