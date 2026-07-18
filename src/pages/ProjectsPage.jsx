import Button from '../components/Button';
import Container from '../components/Container';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import Seo from '../components/Seo';
import { featuredProjects } from '../data/content';

function ProjectsPage() {
  return (
    <div className="pb-20">
      <Seo title="Projects" description="A marketplace-style project showcase for Sandra Munachi’s future work, case studies, and featured builds." />
      <section className="border-b border-black/10 py-20">
        <Container className="space-y-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle eyebrow="Projects" title="Work samples and ideas" description="Placeholder project cards demonstrating the structure for future work and case studies." />
            <Button href="/" variant="secondary">Back home</Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <div className="rounded-[2rem] border border-black/10 bg-black/[0.02] p-8 sm:p-10">
            <SectionTitle eyebrow="Next step" title="Interested in collaborating?" description="This placeholder CTA invites future clients to reach out when the real portfolio content is ready." />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/" variant="primary">Contact</Button>
              <Button href="/about" variant="secondary">Read about me</Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default ProjectsPage;
