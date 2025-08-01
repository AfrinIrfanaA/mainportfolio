import { Award } from 'lucide-react';

export const CertificationsSection = () => {
  const certifications = [
    {
      title: "MERN Stack Internship",
      issuer: "VEI Technologies",
      date: "2024",
      icon: "🖥️"
    },
    {
      title: "Machine Learning with Python",
      issuer: "LinkedIn Learning",
      date: "2024",
      icon: "📈"
    },
    {
      title: "React.js Development",
      issuer: "LinkedIn Learning",
      date: "2024",
      icon: "⚛️"
    },
    {
      title: "Mobile App for Direct Market Access – Idea Presentation",
      issuer: "Velammal College of Engineering and Technology",
      date: "2024",
      icon: "📱"
    },
    {
      title: "Hackathon Participation",
      issuer: "MIC and AICTE",
      date: "2023 & 2024",
      icon: "🏁"
    },
    {
      title: "PHP and MySQL",
      issuer: "Spoken Tutorial",
      date: "2024",
      icon: "🐘"
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Certifications & Achievements</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Continuous learning and professional development in cutting-edge technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div key={index} className="card-hover bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl">
                {cert.icon}
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">{cert.title}</h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">{cert.issuer}</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{cert.date}</p>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                <Award className="w-5 h-5 text-yellow-500 mx-auto" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
