
import { useState } from "react";
import {
  ArrowUpRight,
  Github,
  Eye,
  ChevronDown,
  BrainCircuit,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  LayoutGrid,
  FolderKanban,
} from "lucide-react";

// ==================================================
// PROJECT DATA
// ==================================================

const projects = [
  {
    title: "FactCheck OS",
    subtitle: "AI-Powered Claim Verification",
    category: "AI / Machine Learning",
    filter: "AI / ML",
    description:
      "A trustworthy AI claim-level verification system designed to identify hallucinated AI-generated claims using NLP and evidence-based verification.",
    tech: ["React", "Node.js", "PostgreSQL", "NLP", "BERT"],
    number: "01",
    theme: "blue",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&auto=format&fit=crop&q=85",
    imageTitle: "FactCheck OS",
    imageSubtitle: "Verify. Trust. Fact-Check.",
    live: "https://trustworthy-ai-4rvp-beta.vercel.app/",
    source: null,
  },

  {
    title: "LegalEaseAI",
    subtitle: "AI-Powered Indian Legal Assistant",
    category: "AI / Full Stack",
    filter: "AI / ML",
    description:
      "An AI-powered Indian legal assistance platform featuring a legal chatbot, lawyer search, legal templates, case success prediction, appointment management, and separate user and lawyer portals.",
    tech: ["React", "Node.js", "MongoDB", "AI", "ML"],
    number: "02",
    theme: "green",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&auto=format&fit=crop&q=85",
    imageTitle: "LegalEaseAI",
    imageSubtitle: "AI-Powered Legal Assistance",
    live: "https://legalease-virid.vercel.app/",
    source: "https://github.com/AfrinIrfanaA/LawMate",
  },

  {
    title: "BiteBliss",
    subtitle: "Food & Recipe Website",
    category: "Web Development",
    filter: "Web Development",
    description:
      "A modern food blog for recipe discovery, food exploration, recipe sharing, search functionality, and food lovers.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    number: "03",
    theme: "orange",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=900&auto=format&fit=crop&q=85",
    imageTitle: "BiteBliss",
    imageSubtitle: "Cook • Explore • Enjoy",
    live: "https://bitebliss-pearl.vercel.app/",
    source: "https://github.com/AfrinIrfanaA/bitebliss",
  },

  {
    title: "Library Management System",
    subtitle: "Digital Library Application",
    category: "Web Development",
    filter: "Web Development",
    description:
      "A library management application designed to organize book collections, manage book issuing and returning, and provide library analytics through a responsive interface.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    number: "04",
    theme: "purple",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&auto=format&fit=crop&q=85",
    imageTitle: "Library Management",
    imageSubtitle: "Explore • Read • Learn",
    live: "https://library27.netlify.app/",
    source: "https://github.com/AfrinIrfanaA/library",
  },

  {
    title: "10Rs Baithulmal App",
    subtitle: "Donation & Financial Management",
    category: "Freelance Project",
    filter: "Freelance",
    description:
      "A donation and financial management application developed for a trust. Includes donor registration, monthly contribution tracking, receipt generation, admin approval, fund distribution, and Kadan management.",
    tech: ["React", "FastAPI", "Python", "MongoDB"],
    number: "05",
    theme: "emerald",
    image:
      "https://media.istockphoto.com/id/467661889/photo/red-heart-in-human-hands.jpg?s=170667a&w=0&k=20&c=vJhXHI5BnC6oaZqu0rZpEZjlFxTYNbPWPk6rqUrg804=",
    imageTitle: "Baithulmal",
    imageSubtitle: "For a Better Tomorrow",
    live: "https://10rs-baithulmal-five.vercel.app/",
    source: "https://github.com/baithulmal10/10rsBaithulmal",
  },

  {
    title: "Ajantha Textiles",
    subtitle: "Shop Accounting & Supplier Management",
    category: "Freelance Project",
    filter: "Freelance",
    description:
      "A business management application for textile shop operations, including daily sales, expenses, profit tracking, supplier purchases, payment records, and outstanding balances with Tamil and English support.",
    tech: ["React", "Node.js", "MongoDB"],
    number: "06",
    theme: "amber",
    image:
      "https://cdn.pixabay.com/photo/2020/04/23/18/45/bright-5083614_1280.jpg",
    imageTitle: "Ajantha Textiles",
    imageSubtitle: "Quality in Every Thread",
    live: "https://ajantha-supplier.vercel.app/",
    source: "https://github.com/AfrinIrfanaA/Ajantha_Supplier",
  },

  {
    title: "Zerberus AI",
    subtitle: "Enterprise Compliance Workspace",
    category: "Internship Project",
    filter: "Internship",
    description:
      "Contributed to an enterprise compliance management platform involving framework management, provider integrations, filtering, Statement of Applicability validation, duplicate validation, bug testing, and documentation.",
    tech: ["React", "JavaScript", "APIs", "Git"],
    number: "07",
    theme: "indigo",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900&auto=format&fit=crop&q=85",
    imageTitle: "Zerberus AI",
    imageSubtitle: "Enterprise Security",
    live: null,
    source: null,
  },

  {
    title: "Surprise Gift E-commerce",
    subtitle: "Online Gift Shopping Platform",
    category: "Internship Project",
    filter: "Internship",
    description:
      "A MERN stack e-commerce application developed for surprise gifts, featuring product listings, user authentication, shopping functionality, and payment options.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    number: "08",
    theme: "pink",
    image:
      "https://luxurycustombox.com/wp-content/uploads/2026/05/Custom-Printed-Pink-Gift-Boxes.webp",
    imageTitle: "Surprise Gifts",
    imageSubtitle: "Make Every Moment Special",
    live: "https://nosurprise.netlify.app/",
    source: "https://github.com/AfrinIrfanaA/surprise",
  },
];

// ==================================================
// CATEGORY COLORS
// ==================================================

const themeStyles = {
  blue: "bg-blue-100 text-blue-700",
  green: "bg-emerald-100 text-emerald-700",
  orange: "bg-orange-100 text-orange-700",
  purple: "bg-purple-100 text-purple-700",
  emerald: "bg-green-100 text-green-700",
  amber: "bg-orange-100 text-orange-700",
  indigo: "bg-blue-100 text-blue-700",
  pink: "bg-pink-100 text-pink-700",
};

// ==================================================
// FILTER OPTIONS
// ==================================================

const filters = [
  { name: "All", icon: LayoutGrid },
  { name: "AI / ML", icon: BrainCircuit },
  { name: "Web Development", icon: Code2 },
  { name: "Freelance", icon: BriefcaseBusiness },
  { name: "Internship", icon: GraduationCap },
];

// ==================================================
// PROJECT CARD
// ==================================================

const ProjectCard = ({ project }) => {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* IMAGE SECTION */}

      <div className="relative h-[190px] overflow-hidden">

        <img
          src={project.image}
          alt={project.imageTitle}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        {/* Image Overlay */}

        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />

        {/* Image Title */}

        <div className="absolute left-5 top-1/2 max-w-[80%] -translate-y-1/2 text-white">

          <h3 className="text-xl font-bold drop-shadow-lg sm:text-2xl">
            {project.imageTitle}
          </h3>

          <p className="mt-1 text-xs font-medium text-white/90 sm:text-sm">
            {project.imageSubtitle}
          </p>

        </div>

        {/* Project Number */}

        <span className="absolute right-3 top-3 flex h-8 w-9 items-center justify-center rounded-full bg-white text-xs font-bold text-slate-900 shadow-md">
          {project.number}
        </span>

      </div>

      {/* CARD CONTENT */}

      <div className="flex flex-1 flex-col p-5">

        {/* CATEGORY */}

        <div className="mb-3">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
              themeStyles[project.theme]
            }`}
          >
            {project.category}
          </span>
        </div>

        {/* TITLE */}

        <h3 className="mb-1 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
          {project.title}
        </h3>

        {/* SUBTITLE */}

        <p className="mb-3 text-sm font-medium text-blue-800">
          {project.subtitle}
        </p>

        {/* DESCRIPTION */}

        <p className="mb-5 flex-grow text-sm leading-6 text-slate-600">
          {project.description}
        </p>

        {/* TECH STACK */}

        <div className="mb-5">

          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Tech Stack
          </p>

          <div className="flex flex-wrap gap-2">

            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-md bg-slate-100 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700"
              >
                {item}
              </span>
            ))}

          </div>

        </div>

        {/* PROJECT LINKS */}

        <div className="mt-auto flex items-center gap-4 border-t border-slate-100 pt-4">

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800"
            >
              <Eye size={17} />
              Live Demo
              <ArrowUpRight size={15} />
            </a>
          )}

          {project.source && (
            <a
              href={project.source}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 transition-colors hover:text-blue-600"
            >
              <Github size={19} />
              Source
            </a>
          )}

          {!project.live && !project.source && (
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
              <BriefcaseBusiness size={17} />
              Project Contribution
            </span>
          )}

        </div>

      </div>
    </article>
  );
};

// ==================================================
// MAIN PROJECT SECTION
// ==================================================

export const ProjectsSection = () => {

  const [activeFilter, setActiveFilter] = useState("All");

  // Display all eight projects initially
  const [showAllProjects, setShowAllProjects] = useState(true);

  // FILTER PROJECTS

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.filter === activeFilter
        );

  // SHOW ALL / SHOW LESS

  const visibleProjects = showAllProjects
    ? filteredProjects
    : filteredProjects.slice(0, 3);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-gradient-to-br from-[#f4f7ff] via-white to-[#eaf2ff] py-16 sm:py-20"
    >

      {/* DECORATIVE BACKGROUND */}

      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl" />

      {/* MAIN CONTAINER */}

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* HEADER */}

        <div className="mb-10">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-xs font-bold text-blue-700">
            <FolderKanban size={16} />
            Portfolio / My Work
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

            {/* TITLE */}

            <div>

              <h2 className="text-4xl font-extrabold tracking-tight text-[#101b4b] sm:text-5xl">
                Projects I've Built
                <span className="text-blue-600">.</span>
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Exploring ideas and building practical solutions
                through AI, full-stack development, and real-world
                applications.
              </p>

            </div>

            {/* CATEGORY FILTERS */}

            <div className="flex flex-wrap items-center gap-2">

              {filters.map((filter) => {

                const Icon = filter.icon;
                const isActive = activeFilter === filter.name;

                return (
                  <button
                    key={filter.name}
                    type="button"
                    onClick={() => {
                      setActiveFilter(filter.name);
                      setShowAllProjects(true);
                    }}
                    className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                      isActive
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                        : "border border-slate-100 bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    <Icon size={16} />
                    {filter.name}
                  </button>
                );
              })}

            </div>

          </div>

        </div>

        {/* PROJECT COUNT */}

        <div className="mb-5 flex items-center justify-between">

          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-bold text-slate-900">
              {visibleProjects.length.toString().padStart(2, "0")}
            </span>
            {" "}of{" "}
            <span className="font-bold text-slate-900">
              {filteredProjects.length.toString().padStart(2, "0")}
            </span>
            {" "}projects
          </p>

        </div>

        {/* PROJECT GRID - THREE PER ROW ON DESKTOP */}

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.number}
              project={project}
            />
          ))}

        </div>

        {/* EMPTY STATE */}

        {filteredProjects.length === 0 && (
          <div className="py-16 text-center text-slate-500">
            No projects found.
          </div>
        )}

        {/* VIEW ALL / SHOW LESS */}

        {filteredProjects.length > 3 && (

          <div className="mt-12 flex justify-center">

            <button
              type="button"
              onClick={() =>
                setShowAllProjects(!showAllProjects)
              }
              className="inline-flex items-center gap-3 rounded-full bg-[#111b50] px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:bg-blue-600"
            >

              {showAllProjects
                ? "Show Less"
                : `View All ${filteredProjects.length} Projects`}

              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${
                  showAllProjects ? "rotate-180" : ""
                }`}
              />

            </button>

          </div>
        )}

      </div>

    </section>
  );
};

export default ProjectsSection;
