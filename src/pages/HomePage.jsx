import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import Container from '../components/Container';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import Seo from '../components/Seo';
import SkillBadge from '../components/SkillBadge';
import { featuredProjects, heroHighlights, services, skills } from '../data/content';

function HomePage() {
  return (
    <div className="pb-16">
      <Seo title="Home" description="Placeholder portfolio introduction for Sandra Munachi, highlighting her work, services, and professional focus." />
      <section className="border-b border-black/10">
        <Container className="py-20 sm:py-24 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-8">
              <div className="space-y-5">
                <p className="font-display text-sm uppercase tracking-[0.3em] text-accent">Portfolio placeholder</p>
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-black sm:text-5xl lg:text-6xl">
                  I’m Sandra Munachi — building thoughtful digital experiences with clarity and care.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-black/70">
                  This is placeholder copy for a polished personal portfolio that will later be replaced with real biography, experience, and work.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {heroHighlights.map((item) => (
                  <span key={item} className="rounded-full border border-black/10 px-4 py-2 text-sm text-black/70">
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/projects" variant="primary">
                  View work <ArrowRight size={16} className="ml-2" />
                </Button>
                <Button href="/about" variant="secondary">Learn more</Button>
              </div>
            </motion.div>
            <motion.aside initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.08 }} className="rounded-[2rem] border border-black/10 bg-black/[0.02] p-8 shadow-soft">
              <div className="space-y-4">
                <div className="h-40 rounded-[1.5rem] border border-dashed border-black/10 bg-white" />
                <div className="space-y-3">
                  <p className="font-display text-sm uppercase tracking-[0.3em] text-accent">Current focus</p>
                  <p className="text-lg leading-8 text-black/70">
                    Placeholder note about current product work, collaboration preferences, and upcoming availability.
                  </p>
                </div>
              </div>
            </motion.aside>
          </div>
        </Container>
      </section>

      <section className="border-b border-black/10 py-20">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle eyebrow="Featured work" title="Selected projects" description="A simple, structured preview of the type of work that will be featured here later." />
            <Button href="/projects" variant="secondary">Explore all</Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.slice(0, 3).map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-black/10 py-20">
        <Container className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle eyebrow="Skills" title="A focused toolkit" description="Placeholder skills that will be replaced with real technical strengths and capabilities." />
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <SkillBadge key={skill}>{skill}</SkillBadge>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="rounded-[2rem] border border-black/10 bg-black/[0.02] p-8 sm:p-10 lg:p-12">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <SectionTitle eyebrow="Services" title="Available for select projects" description="Placeholder services that will later be replaced with concrete offerings and engagement details." />
              <Button href="/projects" variant="primary">Start a conversation</Button>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {services.map((service) => (
                <div key={service.title} className="rounded-2xl border border-black/10 bg-white p-6">
                  <h3 className="text-lg font-semibold text-black">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-black/70">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default HomePage;
