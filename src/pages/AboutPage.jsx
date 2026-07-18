import Container from '../components/Container';
import SectionTitle from '../components/SectionTitle';
import Seo from '../components/Seo';
import SkillBadge from '../components/SkillBadge';
import { skills } from '../data/content';

const sections = [
  {
    title: 'Biography',
    content: 'Placeholder biography section that introduces Sandra in a calm, professional voice without making unsupported claims.',
  },
  {
    title: 'Journey',
    content: 'Placeholder journey section describing the path, growth, and values behind the work. This will be replaced later with a real story.',
  },
  {
    title: 'Experience',
    content: 'Placeholder experience section for summarizing background, roles, and expertise in a simple and credible format.',
  },
  {
    title: 'Values',
    content: 'Placeholder values section highlighting clarity, craftsmanship, thoughtful collaboration, and dependable execution.',
  },
  {
    title: 'Interests',
    content: 'Placeholder interests section that can later include hobbies, influences, or areas of focus outside of client work.',
  },
];

function AboutPage() {
  return (
    <div className="pb-20">
      <Seo title="About" description="A placeholder about page that introduces Sandra Munachi’s story, values, experience, and interests." />
      <section className="border-b border-black/10 py-20">
        <Container className="space-y-10">
          <SectionTitle eyebrow="About" title="A placeholder story with room to grow" description="Everything on this page is intentionally written as placeholder content so the structure is solid before real details are added." />
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[2rem] border border-black/10 bg-black/[0.02] p-8 shadow-soft">
              <div className="h-56 rounded-[1.5rem] border border-dashed border-black/10 bg-white" />
            </div>
            <div className="space-y-8">
              {sections.map((section) => (
                <div key={section.title} className="space-y-3 rounded-2xl border border-black/10 bg-white p-6">
                  <h3 className="text-lg font-semibold text-black">{section.title}</h3>
                  <p className="text-sm leading-7 text-black/70">{section.content}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <div className="rounded-[2rem] border border-black/10 bg-white p-8 sm:p-10">
            <SectionTitle eyebrow="Toolkit" title="Skills and strengths" description="A placeholder list of capabilities that will later be tailored to real experience." />
            <div className="mt-8 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <SkillBadge key={skill}>{skill}</SkillBadge>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default AboutPage;
