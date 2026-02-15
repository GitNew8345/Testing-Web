
import React, { useState, useEffect } from 'react';
import { PROJECTS, SERVICES, PORTFOLIO_PRD } from './constants';
import { Project, Service } from './types';

// Helper Components
const Navbar: React.FC<{ onShowPrd: () => void }> = ({ onShowPrd }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex justify-between items-center">
    <div className="text-2xl font-extrabold tracking-tighter text-indigo-600">
      DEV<span className="text-slate-900">FLOW.</span>
    </div>
    <div className="hidden md:flex space-x-8 font-medium text-slate-600">
      <a href="#services" className="hover:text-indigo-600 transition-colors">Services</a>
      <a href="#projects" className="hover:text-indigo-600 transition-colors">Projects</a>
      <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
      <button 
        onClick={onShowPrd}
        className="text-indigo-600 font-bold hover:underline"
      >
        View PRD
      </button>
    </div>
    <button className="md:hidden text-slate-800">
      <i className="fa-solid fa-bars text-xl"></i>
    </button>
  </nav>
);

const Hero: React.FC = () => (
  <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
    <div className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-semibold mb-6 animate-pulse">
      Available for New Projects
    </div>
    <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
      Building the <span className="text-indigo-600">future</span>, one line of code at a time.
    </h1>
    <p className="text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
      Freelance Software Developer specializing in high-performance web applications, AI integrations, and intuitive user experiences.
    </p>
    <div className="flex flex-col sm:flex-row gap-4">
      <a href="#contact" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all transform hover:-translate-y-1 shadow-lg shadow-indigo-200">
        Start a Project
      </a>
      <a href="#projects" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all">
        View My Work
      </a>
    </div>
  </section>
);

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-white p-8 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-xl transition-all group">
    <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
      <i className={`fa-solid ${service.icon} text-2xl`}></i>
    </div>
    <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
    <p className="text-slate-600 leading-relaxed">{service.description}</p>
  </div>
);

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl transition-all flex flex-col">
    <div className="h-64 overflow-hidden">
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" 
      />
    </div>
    <div className="p-8 flex flex-col flex-grow">
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map(tag => (
          <span key={tag} className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
            {tag}
          </span>
        ))}
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-3">{project.title}</h3>
      <p className="text-slate-600 mb-6 flex-grow">{project.description}</p>
      <a href={project.link} className="text-indigo-600 font-bold flex items-center hover:translate-x-1 transition-transform">
        View Case Study <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
      </a>
    </div>
  </div>
);

const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100">
      {submitted ? (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fa-solid fa-check text-3xl"></i>
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-2">Message Sent!</h3>
          <p className="text-slate-600">Thank you for reaching out. I'll get back to you within 24 hours.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Your Name</label>
              <input 
                required
                type="text" 
                placeholder="John Doe"
                className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
              <input 
                required
                type="email" 
                placeholder="john@example.com"
                className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" 
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
            <textarea 
              required
              rows={5} 
              placeholder="Tell me about your project..."
              className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            ></textarea>
          </div>
          <button 
            type="submit" 
            className="w-full bg-slate-900 text-white font-bold py-5 rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
          >
            Send Inquiry
          </button>
        </form>
      )}
    </div>
  );
};

const PRDModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-2xl animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors text-2xl"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>
        
        <div className="p-8 md:p-12">
          <div className="mb-10">
            <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm">Documentation</span>
            <h2 className="text-4xl font-extrabold text-slate-900 mt-2">Portfolio PRD</h2>
            <p className="text-slate-500 mt-2">Product Requirements Document for this application.</p>
          </div>

          <div className="space-y-10">
            <section>
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <i className="fa-solid fa-circle-info text-indigo-500 mr-3"></i> Overview
              </h3>
              <p className="text-slate-600 leading-relaxed text-lg">{PORTFOLIO_PRD.overview}</p>
            </section>

            <div className="grid md:grid-cols-2 gap-10">
              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Target Users</h3>
                <ul className="space-y-3">
                  {PORTFOLIO_PRD.targetUsers.map((u, i) => (
                    <li key={i} className="flex items-start text-slate-600">
                      <i className="fa-solid fa-user-check text-indigo-500 mt-1 mr-3 text-sm"></i> {u}
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Goals</h3>
                <ul className="space-y-3">
                  {PORTFOLIO_PRD.goals.map((g, i) => (
                    <li key={i} className="flex items-start text-slate-600">
                      <i className="fa-solid fa-bullseye text-indigo-500 mt-1 mr-3 text-sm"></i> {g}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="bg-slate-50 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Problem Statement</h3>
              <p className="text-slate-600 italic">"{PORTFOLIO_PRD.problemStatement}"</p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900 mb-4">User Stories</h3>
              <div className="space-y-4">
                {PORTFOLIO_PRD.userStories.map((s, i) => (
                  <div key={i} className="bg-white border border-slate-200 p-4 rounded-xl flex items-center">
                    <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold mr-4 shrink-0">{i+1}</span>
                    <p className="text-slate-600">{s}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid md:grid-cols-2 gap-10 pb-10 border-t pt-10 border-slate-100">
              <section>
                <h3 className="text-xl font-bold text-green-600 mb-4">Scope In</h3>
                <ul className="space-y-2">
                  {PORTFOLIO_PRD.scopeIn.map((item, i) => (
                    <li key={i} className="text-slate-600 flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i> {item}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h3 className="text-xl font-bold text-red-600 mb-4">Scope Out</h3>
                <ul className="space-y-2">
                  {PORTFOLIO_PRD.scopeOut.map((item, i) => (
                    <li key={i} className="text-slate-600 flex items-center"><i className="fa-solid fa-xmark text-red-500 mr-2"></i> {item}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [isPrdOpen, setIsPrdOpen] = useState(false);

  useEffect(() => {
    // Initial entrance animation logic if needed
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar onShowPrd={() => setIsPrdOpen(true)} />
      <PRDModal isOpen={isPrdOpen} onClose={() => setIsPrdOpen(false)} />

      <main>
        {/* Intro Section */}
        <Hero />

        {/* Services Section */}
        <section id="services" className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Services Offered</h2>
              <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
              <p className="text-slate-500 mt-6 max-w-xl mx-auto">Specialized in high-value technical execution for growing companies.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {SERVICES.map(s => <ServiceCard key={s.id} service={s} />)}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
              <div>
                <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Selected Projects</h2>
                <p className="text-slate-500 max-w-xl">A glimpse into the diverse range of technical solutions I've architected and delivered.</p>
              </div>
              <a href="#" className="text-indigo-600 font-bold hover:underline flex items-center">
                Explore All Repositories <i className="fa-solid fa-arrow-right ml-2"></i>
              </a>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {PROJECTS.map(p => <ProjectCard key={p.id} project={p} />)}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 bg-indigo-600 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-white">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Let's build something <span className="underline decoration-indigo-300">extraordinary</span> together.</h2>
              <p className="text-indigo-100 text-lg mb-10 leading-relaxed">
                Whether you have a specific project in mind or just want to explore how I can help your team, I'd love to hear from you.
              </p>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mr-4">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div>
                    <p className="text-indigo-200 text-sm">Direct Email</p>
                    <p className="font-bold text-lg">hello@devflow.io</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mr-4">
                    <i className="fa-brands fa-linkedin-in"></i>
                  </div>
                  <div>
                    <p className="text-indigo-200 text-sm">Professional Network</p>
                    <p className="font-bold text-lg">linkedin.com/in/devflow</p>
                  </div>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-extrabold tracking-tighter text-indigo-600">
            DEV<span className="text-slate-900">FLOW.</span>
          </div>
          <div className="text-slate-400 text-sm">
            © {new Date().getFullYear()} DevFlow Engineering. Built with React & Tailwind.
          </div>
          <div className="flex space-x-6 text-slate-400">
            <a href="#" className="hover:text-indigo-600"><i className="fa-brands fa-github text-xl"></i></a>
            <a href="#" className="hover:text-indigo-600"><i className="fa-brands fa-twitter text-xl"></i></a>
            <a href="#" className="hover:text-indigo-600"><i className="fa-brands fa-linkedin text-xl"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
