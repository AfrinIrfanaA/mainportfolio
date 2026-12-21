import { Code, Database, Brain, Settings } from 'lucide-react';

export const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <Code className="w-12 h-12 text-blue-600 mx-auto" />,
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      skills: ["React.js", "HTML5", "Tailwind CSS"]
    },
    {
      title: "Backend", 
      icon: <Database className="w-12 h-12 text-green-600 mx-auto" />,
      bgColor: "bg-green-50 dark:bg-green-900/20",
      skills: ["Node.js", "Express.js", "MongoDB"]
    },
    {
      title: "AI/ML",
      icon: <Brain className="w-12 h-12 text-purple-600 mx-auto" />,
      bgColor: "bg-purple-50 dark:bg-purple-900/20", 
      skills: ["Python", "Machine Learning", "NLP"]
    },
    {
      title: "Tools",
      icon: <Settings className="w-12 h-12 text-orange-600 mx-auto" />,
      bgColor: "bg-orange-50 dark:bg-orange-900/20",
      skills: ["GitHub", "Postman", "Netlify", "Figma", "Docker"]
    }
  ];

  const getSkillBadgeColor = (categoryIndex: number) => {
    const colors = [
      "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300",
      "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300", 
      "bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300",
      "bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300"
    ];
    return colors[categoryIndex];
  };

  return (
    <section id="skills" className="py-24 bg-gradient-to-br from-white via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Skills & Technologies</h2>
          <div className="section-divider mx-auto"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
            Expertise across the full development stack with cutting-edge technologies
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="text-center">
              <div className={`${category.bgColor} p-4 rounded-lg mb-4`}>
                {category.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{category.title}</h3>
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex} 
                    className={`skill-badge inline-block ${getSkillBadgeColor(index)} px-3 py-1 rounded-full text-sm`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
