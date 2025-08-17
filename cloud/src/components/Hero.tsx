import { Download, Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useEffect, useState } from "react";

export const Hero = () => {
  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Tanushree_resume.pdf";
    link.download = "Tanushree_resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const [showHeader, setShowHeader] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShowHeader(true);
      } else {
        setShowHeader(false);
      }

    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Floating TK Icon Header */}
      {showHeader && (
        <div className="fixed top-4 left-4 z-50">
          <a
            href="#hero"
            className="text-white bg-gradient-to-r from-purple-600 to-blue-600 p-3 rounded-full shadow-lg hover:scale-105 transition-transform font-bold text-xl"
          >
            TK
          </a>
        </div>
      )}

      <section
        id="hero"
        className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gray-950"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-gray-900 to-blue-900/20"></div>

        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
                Tanushree Kher
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                Python Full Stack Developer | DevOps Trainee on AWS Cloud
              </p>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                I craft beautiful, functional web experiences with modern technologies.
                Passionate about creating digital solutions that make a difference — and deploying them efficiently with DevOps practices on the cloud.
              </p>

              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
  <Button
    onClick={handleDownloadResume}
    className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 w-60"
  >
    <Download className="h-5 w-5" />
    Download Resume
  </Button>

  <a
    href="https://github.com/tanushreekher"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 w-60"
  >
    <Github className="h-5 w-5" />
    GitHub
  </a>
</div>

            </div>

            {/* Right Image */}
            <div className="flex justify-center md:justify-end">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-purple-500 shadow-lg">
                <Image
                  src="/mee.jpeg" // place your image in public folder and rename it properly
                  alt="Tanushree Kher"
                  layout="fill"
                  objectFit="cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Modern Scroll Indicator with SVG Arrows */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1">
          <svg className="w-6 h-6 text-gray-400 animate-bounce [animation-delay:0s]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          <svg className="w-6 h-6 text-gray-400 animate-bounce [animation-delay:0.2s]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          <svg className="w-6 h-6 text-gray-400 animate-bounce [animation-delay:0.4s]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

      </section>
    </>
  );
};
