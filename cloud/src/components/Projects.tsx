
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Projects = () => {
  const projects = [
    {
      title: "Ink-Wealth",
  description: "A professional wealth management platform designed for Ink Wealth, offering users tools to plan and grow their investments confidently. This project features an intuitive frontend UI, customized as per client requirements, including an interactive Asset Allocation Calculator to help users diversify and balance their portfolio. The site emphasizes long-term financial planning, knowledge-sharing, and trust.",
  image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop", // Replace with actual screenshot if available
  tech: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"], // Update based on actual tech used
  github: "#", // Link to GitHub repo
  demo: "#" // Link to live demo
    },
    {
      title: "Portfolio Website",
  description: "A fully responsive and dynamic personal portfolio website built using React for the frontend and Node.js with MySQL for the backend. The website showcases projects, skills, and experience, with a functional contact form that stores messages directly in a database. Designed with a clean UI and hosted on an Ubuntu-based AWS EC2 instance.",
  image: "https://images.unsplash.com/photo-1508780709619-79562169bc64?w=600&h=400&fit=crop", // Replace with your site screenshot
  tech: ["React", "Node.js", "Express", "MySQL", "AWS EC2"],
  github: "#", // Link to GitHub repo
  demo: "#"
    },
    {
      title: "Interior Designing Website",
  description: "A modern, user-friendly website for an interior designing business, built with React, Node.js, and MySQL. Includes a sleek contact form for client inquiries, embedded Google Maps, and smooth navigation. Backend is connected to a MySQL database for data storage and form submissions, hosted on a Linux-based server.",
  image: "https://images.unsplash.com/photo-1598300053881-5231b6b5c990?w=600&h=400&fit=crop", // Replace with your project screenshot
  tech: ["React", "Node.js", "Express", "MySQL", "Linux"],
  github: "#",  // Link to GitHub repo
  demo: "#"
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and creativity.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10"
              style={{
                animationDelay: `${index * 200}ms`
              }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-semibold mb-4 text-white">{project.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech}
                      className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 text-gray-200 px-3 py-1 rounded-full text-sm border border-gray-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500 flex-1"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </Button>
                  <Button 
                    size="sm"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 flex-1"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Demo
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
