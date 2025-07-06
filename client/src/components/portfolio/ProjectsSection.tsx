import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';

export const ProjectsSection = () => {
  const [showAllProjects, setShowAllProjects] = useState(false);

  const projects = [
    {
      title: "AI Makeup Recommender",
      description: "Intelligent makeup recommendation system using computer vision and machine learning to suggest personalized beauty products.",
      tech: ["Python", "OpenCV", "ML"],
      gradient: "from-pink-400 to-purple-600"
    },
    {
      title: "MERN E-Commerce App", 
      description: "Full-stack e-commerce platform with user authentication, shopping cart, payment integration, and admin dashboard.",
      tech: ["React", "Node.js", "MongoDB"],
      gradient: "from-green-400 to-blue-600"
    },
    {
      title: "Food Blog React App",
      description: "Modern food blog application with recipe sharing, user reviews, search functionality, and responsive design.",
      tech: ["React", "CSS3", "JavaScript"],
      gradient: "from-orange-400 to-red-600"
    },
    {
      title: "Real-Time Chat Application",
      description: "WebSocket-based chat app with multiple rooms, file sharing, emoji reactions, and user presence indicators.",
      tech: ["Socket.io", "Express", "React"],
      gradient: "from-cyan-400 to-blue-600"
    },
    {
      title: "Weather Dashboard",
      description: "Responsive weather application with location-based forecasts, interactive maps, and detailed weather analytics.",
      tech: ["React", "API Integration", "Charts"],
      gradient: "from-indigo-400 to-purple-600"
    },
    {
      title: "Task Management System",
      description: "Collaborative project management tool with drag-and-drop functionality, team collaboration, and progress tracking.",
      tech: ["React", "Node.js", "PostgreSQL"],
      gradient: "from-emerald-400 to-teal-600"
    }
  ];

  const visibleProjects = showAllProjects ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {visibleProjects.map((project, index) => (
            <div key={index} className="card-hover bg-white dark:bg-slate-700 rounded-lg shadow-lg overflow-hidden">
              <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl text-white">💻</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                <div className="mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span 
                      key={techIndex} 
                      className="inline-block bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-2 py-1 rounded text-sm mr-2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-3">
                  <a 
                    href="#" 
                    className="flex-1 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition duration-300 flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a 
                    href="#" 
                    className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-center py-2 rounded hover:bg-gray-50 dark:hover:bg-slate-600 transition duration-300 flex items-center justify-center gap-2"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className={`hidden-projects ${showAllProjects ? 'show' : ''}`}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {projects.slice(3).map((project, index) => (
              <div key={index + 3} className="card-hover bg-white dark:bg-slate-700 rounded-lg shadow-lg overflow-hidden">
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl text-white">💻</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                  <div className="mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <span 
                        key={techIndex} 
                        className="inline-block bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-2 py-1 rounded text-sm mr-2"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-3">
                    <a 
                      href="#" 
                      className="flex-1 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition duration-300 flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                    <a 
                      href="#" 
                      className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-center py-2 rounded hover:bg-gray-50 dark:hover:bg-slate-600 transition duration-300 flex items-center justify-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-12">
          <button 
            onClick={() => setShowAllProjects(!showAllProjects)}
            className="btn-primary text-white px-8 py-3 rounded-xl font-semibold pulse-on-hover"
          >
            {showAllProjects ? 'Show Less' : 'View All Projects'}
          </button>
        </div>
      </div>
    </section>
  );
};
