import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

export const ProjectsSection = () => {
  const [showAllProjects, setShowAllProjects] = useState(false);

  const projects = [
  {
    title: "Law Mate - Legal Assistant App",
    description:
      "AI-powered legal assistant offering legal help, document generation, and lawyer recommendations.(Ongoing)",
    tech: ["React", "Vite", "Tailwind CSS", "Python"],
    gradient: "from-green-300 via-lime-400 to-yellow-300",
    icon: "⚖️",
    live: "https://mylawmate.netlify.app/",
    source: "https://github.com/AfrinIrfanaA/LawMate",
  },
  {
    title: "Library Management System",
    description:
      "A full-stack library management app. Includes book catalog, issue/return system, analytics, and responsive UI.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    gradient: "from-cyan-400 via-blue-500 to-indigo-500",
    icon: "📚",
    live: "https://library27.netlify.app/",
    source: "https://github.com/AfrinIrfanaA/library",
  },
  {
    title: "MERN E-Commerce Gift Store",
    description:
      "Surprise gift store with product catalog, login system, and payment options using MERN stack.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    gradient: "from-pink-400 via-red-400 to-yellow-300",
    icon: "🎁",
    live: "https://nosurprise.netlify.app/",
    source: "https://github.com/AfrinIrfanaA/surprise",
  },
  {
    title: "AI Makeup Recommender",
    description:
      "An app that provides makeup suggestions, virtual try-on, and beauty tutorials based on user profiles.(Ongoing)",
    tech: ["React", "Python", "OpenCV", "ML"],
    gradient: "from-fuchsia-400 via-rose-400 to-pink-500",
    icon: "💄",
    live: "https://ajantha-makeup.netlify.app/",
    source: "https://github.com/AfrinIrfanaA/Makeup",
  },
  {
    title: "React Portfolio Website",
    description:
      "Interactive personal portfolio built with React and Tailwind CSS with theme toggle and project showcase.",
    tech: ["React", "Tailwind CSS"],
    gradient: "from-purple-300 via-violet-400 to-indigo-500",
    icon: "🖥️",
    live: "https://basic-portfolio-01.netlify.app/",
    source: "https://github.com/AfrinIrfanaA/portfolio",
  },
  {
    title: "Delicious Food Blog",
    description:
      "Modern blog for food lovers with recipe sharing, search, and category filtering features.",
    tech: ["React", "Tailwind", "JavaScript"],
    gradient: "from-amber-300 via-orange-400 to-red-400",
    icon: "🍽️",
    live: "https://bliss-unique.netlify.app/",
    source: "https://github.com/AfrinIrfanaA/bitebliss",
  },
  {
    title: "About Me – Basic Portfolio",
    description:
      "Minimal personal website with a clean layout showcasing bio and interests.",
    tech: ["HTML", "CSS"],
    gradient: "from-sky-400 via-teal-400 to-emerald-400",
    icon: "🙋‍♀️",
    live: "https://afrinirfanaa.github.io/aboutd/",
    source: "https://github.com/AfrinIrfanaA/AboutMe",
  },
];


  const visibleProjects = showAllProjects ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => setShowAllProjects(!showAllProjects)}
            className="btn-primary text-white px-8 py-3 rounded-xl font-semibold pulse-on-hover"
          >
            {showAllProjects ? "Show Less" : "View All Projects"}
          </button>
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ title, description, tech, gradient, live, source, icon }) => (
  <div className="card-hover bg-white dark:bg-slate-700 rounded-lg shadow-lg overflow-hidden">
    <div
      className={`h-48 bg-gradient-to-br ${gradient} flex items-center justify-center`}
    >
      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
        <span className="text-white">{icon}</span>
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>
      <div className="mb-4">
        {tech.map((item, idx) => (
          <span
            key={idx}
            className="inline-block bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-2 py-1 rounded text-sm mr-2"
          >
            {item}
          </span>
        ))}
      </div>
      <div className="flex space-x-3">
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition duration-300 flex items-center justify-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            Live Demo
          </a>
        )}
        {source && (
          <a
            href={source}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-center py-2 rounded hover:bg-gray-50 dark:hover:bg-slate-600 transition duration-300 flex items-center justify-center gap-2"
          >
            <Github className="w-4 h-4" />
            Source Code
          </a>
        )}
      </div>
    </div>
  </div>
);
