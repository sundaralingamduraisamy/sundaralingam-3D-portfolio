import { motion } from 'framer-motion';
import { profile } from '../../data/profile';

const MailIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>);
const PhoneIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>);
const LinkedInIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>);
const GitHubIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>);
const GitLabIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 13.29-3.33-10a.42.42 0 0 0-.14-.18.38.38 0 0 0-.22-.11.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18l-2.26 6.67H8.32L6.1 3.26a.42.42 0 0 0-.1-.18.38.38 0 0 0-.26-.08.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18L2 13.29a.74.74 0 0 0 .27.83L12 21l9.69-6.88a.71.71 0 0 0 .31-.83Z"></path></svg>);
const MapPinIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>);

export function Contact() {
  const contacts = [
    { name: 'Email', value: profile.email, icon: <MailIcon />, href: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}` },
    { name: 'Phone', value: profile.phone, icon: <PhoneIcon />, href: `tel:${profile.phone.replace(/\s+/g, '')}` },
    { name: 'LinkedIn', value: 'sundaralingam17', icon: <LinkedInIcon />, href: profile.links.linkedin },
    { name: 'GitHub', value: 'sundaralingamduraisamy', icon: <GitHubIcon />, href: profile.links.github },
    { name: 'GitLab', value: 'sundaralingamduraisamy17', icon: <GitLabIcon />, href: profile.links.gitlab },
    { name: 'Location', value: profile.location, icon: <MapPinIcon />, href: `https://maps.google.com/?q=${encodeURIComponent(profile.location)}` },
  ];

  return (
    <section id="contact" className="min-h-screen py-12 md:py-24 relative bg-transparent z-10 flex flex-col items-center justify-center">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center text-center w-full">
        
        {/* Premium Glass Card Container */}
        <div className="w-full max-w-5xl bg-black/40 backdrop-blur-sm border border-white/10 p-8 md:p-16 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col items-center">
          
          {/* Subtle glowing orb inside the card for premium effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-48 bg-neonCyan/20 blur-[100px] pointer-events-none -z-10"></div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-neonCyan"></div>
              <span className="text-neonCyan font-mono text-sm uppercase tracking-widest drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">05. What's Next?</span>
              <div className="h-[1px] w-12 bg-neonCyan"></div>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold font-sans text-white tracking-tighter mt-4 drop-shadow-lg">
              Get In Touch
            </h2>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl text-gray-300 text-lg md:text-xl leading-relaxed mb-16 drop-shadow-md"
          >
            I am actively seeking full-time opportunities where I can leverage my expertise in AI, Cloud, and Full-Stack Development to build impactful solutions. Whether you have an exciting role to discuss, a collaborative project, or simply want to connect, my inbox is always open.
          </motion.p>
          
          {/* Contact Grid */}
          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contacts.map((contact, index) => (
              <motion.a
                key={contact.name}
                href={contact.href}
                target={contact.href.startsWith('http') ? "_blank" : undefined}
                rel={contact.href.startsWith('http') ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="group bg-black/40 border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center hover:bg-neonCyan/10 hover:border-neonCyan/50 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] hover:-translate-y-1"
              >
                <div className="text-neonCyan mb-4 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-all duration-300">
                  {contact.icon}
                </div>
                <h3 className="text-white font-bold mb-2 uppercase tracking-widest text-sm">{contact.name}</h3>
                <p className="text-gray-400 font-mono text-xs text-center break-all group-hover:text-neonCyan/80 transition-colors">
                  {contact.value}
                </p>
              </motion.a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
