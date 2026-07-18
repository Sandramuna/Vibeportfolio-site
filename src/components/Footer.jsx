import { Github, Linkedin, Mail, Send } from 'lucide-react';

const socialLinks = [
  { label: 'GitHub', href: '#', icon: Github },
  { label: 'LinkedIn', href: '#', icon: Linkedin },
  { label: 'Twitter/X', href: '#', icon: Send },
  { label: 'Email', href: 'mailto:hello@example.com', icon: Mail },
];

function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="font-display text-sm uppercase tracking-[0.3em] text-accent">Available for select work</p>
            <p className="max-w-xl text-base leading-7 text-black/70">Placeholder footer copy that encourages future clients to reach out for collaboration opportunities.</p>
          </div>
          <a href="mailto:hello@example.com" className="inline-flex items-center gap-2 text-sm font-medium text-black hover:text-accent">
            <Mail size={16} /> hello@example.com
          </a>
        </div>
        <div className="flex flex-col gap-4 border-t border-black/10 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-4">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.label} href={item.href} className="inline-flex items-center gap-2 text-sm font-medium text-black/70 hover:text-accent" aria-label={item.label}>
                  <Icon size={16} /> {item.label}
                </a>
              );
            })}
          </div>
          <p className="text-sm text-black/60">© 2026 Sandra Munachi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
