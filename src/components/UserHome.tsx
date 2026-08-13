import { useState } from 'react';
import { Github, Linkedin, Mail, GraduationCap, Briefcase, FolderGit2, Palette } from 'lucide-react';

import Navbar from '@/components/Navbar';
import Timeline from '@/components/Timeline';
import ProjectCard from '@/pages/Projects/ProjectCard';
import ProjectDetail from '@/pages/Projects/ProjectDetail';
import Art from '@/pages/Art/Art';
import type { Project, UserData } from '@/data/types';

import './UserHome.scss';

const UserHome = ({ data }: { data: UserData }) => {
  const [active, setActive] = useState<{ project: Project; origin: DOMRect } | null>(null);

  return (
    <div className="user-home">
      <section id="snapshot" className="hero">
        <h1>{data.name}</h1>
        <h2>{data.title}</h2>
        <p className="intro">{data.intro}</p>
        <div className="hero-links">
          <a href={data.links.github} target="_blank" rel="noreferrer">
            <Github size={20} /> GitHub
          </a>
          {data.links.linkedin && (
            <a href={data.links.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={20} /> LinkedIn
            </a>
          )}
          {data.links.email && (
            <a href={data.links.email}>
              <Mail size={20} /> Email
            </a>
          )}
          {/* Code necessary for the drop shadow without bloating the css */}
          {/* <svg className="hero-tear" viewBox="0 0 100 10" preserveAspectRatio="none">
            <defs>
              <filter id="tear-shadow" x="-20%" y="-20%" width="140%" height="200%">
                <feDropShadow dx="0" dy="-1.5" stdDeviation="1" floodOpacity="0.35" />
              </filter>
            </defs>
            <polygon
              points="0,10 5,2 10,8 15,1 20,7 25,0.5 30,9 35,1.5 40,7.5 45,0.8
              50,8.5 55,2 60,7 65,0.5 70,9.5 75,1 80,8 85,1.5 90,9 95,0.5 100,10 0,10"
              fill="#BAD9B5"
              filter="url(#tear-shadow)"
            />
          </svg> */}
        </div>
      </section>

      <Navbar />

      <div className="sections">
        <section id="education" className="band">
          <div className="band-inner">
            <h2 className="section-heading">
              <GraduationCap /> Education
            </h2>
            <Timeline entries={data.education} />
          </div>
        </section>

        <section id="experience" className="band">
          <div className="band-inner">
            <h2 className="section-heading">
              <Briefcase /> Experience
            </h2>
            <Timeline entries={data.experience} />
          </div>
        </section>

        <section id="projects" className="band">
          <div className="band-inner">
            <h2 className="section-heading">
              <FolderGit2 /> Projects
            </h2>
            <div className="projects-grid">
              {data.projects.map((project) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  onOpen={(origin) => setActive({ project, origin })}
                />
              ))}
            </div>
          </div>
        </section>

        {data.showArt && (
          <section id="art" className="band">
            <div className="band-inner">
              <h2 className="section-heading">
                <Palette /> Art Studio
              </h2>
              <Art />
            </div>
          </section>
        )}
      </div>

      {active && (
        <ProjectDetail project={active.project} origin={active.origin} onClose={() => setActive(null)} />
      )}
    </div>
  );
};

export default UserHome;
