import { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'EMAIL',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: Mail,
    external: false,
    hoverBg: '#2563eb',
    hoverInk: '#ffffff',
  },
  {
    id: 'phone',
    label: 'PHONE',
    value: PROFILE.phone,
    href: PROFILE.phoneHref,
    icon: Phone,
    external: false,
    hoverBg: '#047857',
    hoverInk: '#ffffff',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: '/in/vignesh-t-07r',
    href: PROFILE.linkedinUrl,
    icon: Linkedin,
    external: true,
    hoverBg: '#0a66c2',
    hoverInk: '#ffffff',
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: '@VIGNESH-COLD',
    href: PROFILE.githubUrl,
    icon: Github,
    external: true,
    hoverBg: 'var(--cta-solid-bg)',
    hoverInk: 'var(--cta-solid-ink)',
  },
] as const;

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative border-t px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col items-center text-center"
        >
          <h2 className="backdrop-heading text-[3.5rem] leading-[0.84] sm:text-[6rem] md:text-[8.5rem]">
            GET IN TOUCH
          </h2>
        </motion.div>

        <div className="mx-auto max-w-3xl">
          <div className="grid grid-cols-1 gap-8 py-6 sm:grid-cols-2 sm:gap-10">
            {CONTACT_CHANNELS.map((ch, idx) => {
              const Icon = ch.icon;
              const slabStyle = {
                '--slab-hover-bg': ch.hoverBg,
                '--slab-hover-ink': ch.hoverInk,
              } as CSSProperties;

              return (
                <motion.div
                  key={ch.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={ch.href}
                    target={ch.external ? '_blank' : undefined}
                    rel={ch.external ? 'noreferrer' : undefined}
                    title={ch.value}
                    aria-label={`${ch.label}: ${ch.value}`}
                    className="iso-slab group flex items-center justify-between gap-4 rounded-[18px] border px-6 py-5"
                    style={slabStyle}
                  >
                    <div className="flex items-center gap-3.5">
                      <Icon className="h-5 w-5 shrink-0" />
                      <span className="font-display-kanit text-lg font-extrabold uppercase tracking-[0.06em]">
                        {ch.label}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
