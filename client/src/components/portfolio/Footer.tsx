import { Twitter, Linkedin, Github } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-slate-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="text-2xl font-bold mb-4 gradient-text">Afrin Irfana A</div>
          <p className="text-gray-400 mb-6">AI & Data Science Engineer</p>
          <div className="flex justify-center space-x-6 mb-8">
            <a href="https://x.com/Afrinajantha" className="text-gray-400 hover:text-white transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/afrinirfanaa/" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="https://github.com/AfrinIrfanaA" className="text-gray-400 hover:text-white transition-colors">
              <Github className="w-6 h-6" />
            </a>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 text-sm">
              © 2024 Afrin Irfana A. All rights reserved. Built with React Vite and Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
