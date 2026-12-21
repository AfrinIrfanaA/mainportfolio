import { Eye } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">About Me</h2>
          <div className="section-divider mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h3 className="text-3xl md:text-4xl font-bold gradient-text mb-8">
              "Turning ideas into intelligent experiences."
            </h3>
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              Final-year AI & Data Science student experienced in full-stack development and real-time ML. Passionate about creating scalable, intelligent apps that bridge the gap between artificial intelligence and user experience.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-10 leading-relaxed">
              I specialize in building modern web applications using the MERN stack while integrating machine learning capabilities to create smarter, more intuitive user experiences.
            </p>
            <a 
              href="/My_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center btn-primary text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <Eye className="w-6 h-6 mr-3" />
              View Resume
            </a>
          </div>
          
          <div className="space-y-8">
            <div className="interactive-card bg-white/80 dark:bg-slate-700/80 p-8 rounded-2xl shadow-xl card-hover glow-effect">
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-4">🎓</span>
                <h4 className="text-2xl font-bold gradient-text">Education</h4>
              </div>
              <p className="text-lg text-gray-700 dark:text-gray-300 font-semibold">AI & Data Science Engineering</p>
              <p className="text-gray-600 dark:text-gray-400">Final Year Student</p>
            </div>
            
            <div className="interactive-card bg-white/80 dark:bg-slate-700/80 p-8 rounded-2xl shadow-xl card-hover glow-effect">
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-4">💼</span>
                <h4 className="text-2xl font-bold gradient-text">Focus Areas</h4>
              </div>
              <ul className="text-gray-700 dark:text-gray-300 space-y-3 text-lg">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>
                  Full-Stack Web Development
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                  Machine Learning & AI
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></span>
                  Real-time Applications
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                  User Experience Design
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
