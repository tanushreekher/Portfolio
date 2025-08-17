
import { Code2, Palette, Zap, Users, Settings, Terminal, Server, Handshake, ListCheck } from "lucide-react";

export const About = () => {
    const skills = [
        {
            icon: Code2,
            title: "Full Stack Development",
            description: "Building end-to-end web applications using HTML, JavaScript, jQuery, React, Tailwind CSS, Node.js, and Express.js."
        },
        {
            icon: Server,
            title: "Cloud & DevOps (AWS)",
            description: "Learning cloud infrastructure on AWS with EC2, S3, IAM, and automation using CI/CD pipelines.   "
        },
        {
            icon: Terminal,
            title: "Linux & PowerShell",
            description: "Working with Linux command line tools and PowerShell scripting to manage servers and development environments."
        },
        {
            icon: Settings,
            title: "Server Management",
            description: "Understanding web servers, DNS, ports, HTTP methods, hosting, and basic server-side administration."
        },
        {
            icon: Zap,
            title: "Performance Optimization",
            description: "Skilled at streamlining tasks and workflows for better productivity. Focused on delivering high-quality outcomes with thoughtful planning and time management"
        },
        {
            icon: Users,
            title: "Team Collaboration",
            description: "Strong communication skills and experience in agile environments"
        },
        {
            title: "Effective Communication",
            description: "Clearly expressing ideas, asking the right questions, and collaborating efficiently in both technical and non-technical discussions.",
            icon: Handshake,
        },
        {
            title: "Adaptability",
            description: "Quickly learning new technologies, adapting to changing environments, and staying motivated through challenges.",
            icon: ListCheck,
        }
    ];

    return (
        <section className="py-20 bg-gray-800/50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                        About Me
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        I’m a passionate and aspiring Full Stack Developer currently gaining hands-on experience through an internship, where I’m building modern web applications using Python. I'm also exploring DevOps practices with AWS, Docker, and CI/CD tools to understand how scalable systems are built and deployed.
                        My goal is to become a developer who not only writes efficient code but also understands how to deploy, scale, and maintain software in the cloud.

                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skills.map((skill, index) => (
                        <div
                            key={skill.title}
                            className="bg-gray-900/50 p-8 rounded-2xl border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10"
                            style={{
                                animationDelay: `${index * 200}ms`
                            }}
                        >
                            <div className="bg-gradient-to-br from-purple-600 to-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                                <skill.icon className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold mb-4 text-white">{skill.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{skill.description}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <div className="bg-gray-900/50 rounded-2xl p-8 border border-gray-700 max-w-4xl mx-auto">
                        <h3 className="text-2xl font-semibold mb-6 text-white">Technologies Known</h3>
                        <div className="flex flex-wrap justify-center gap-4">
                            {[
                                "Python", "Java", "JavaScript", "React", "Node.js", "MySQL",
                                "PostgreSQL", "Oracle", "Tailwind CSS", "AWS", "Linux", "PowerShell",
                                "Numpy", "Pandas", "Seaborn", "Matplotlib"

                            ].map((tech) => (
                                <span
                                    key={tech}
                                    className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 text-gray-200 px-6 py-3 rounded-full border border-gray-600 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
