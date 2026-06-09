import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  ChevronDown,
  Compass,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Mountain,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Trees,
  Users,
  X,
} from 'lucide-react';
import './styles.css';

const palette = {
  bg: '#EAD9D2',
  primary: '#7A4F45',
  accent: '#A75D4E',
  text: '#222222',
  muted: '#5F5F5F',
  white: '#FFFFFF',
};

const heroImage =
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85';

const experiences = [
  {
    title: 'Mountain Trekking',
    image: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1200&q=85',
    duration: '2D / 1N',
    difficulty: 'Moderate',
    price: 'INR 2,499',
  },
  {
    title: 'Forest Camping',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1200&q=85',
    duration: 'Weekend',
    difficulty: 'Easy',
    price: 'INR 1,999',
  },
  {
    title: 'Waterfall Exploration',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=85',
    duration: '1 Day',
    difficulty: 'Easy',
    price: 'INR 1,499',
  },
  {
    title: 'Sunrise Expeditions',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85',
    duration: 'Night Trek',
    difficulty: 'Hard',
    price: 'INR 2,999',
  },
];

const destinations = [
  { name: 'Lonavala', type: ['All', 'Camping', 'Weekend', 'Family'], image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=85', price: 'INR 2,499' },
  { name: 'Mahabaleshwar', type: ['All', 'Weekend', 'Family'], image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=85', price: 'INR 4,199' },
  { name: 'Panchgani', type: ['All', 'Family', 'Weekend'], image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85', price: 'INR 2,799' },
  { name: 'Bhandardara', type: ['All', 'Camping', 'Weekend'], image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85', price: 'INR 2,999' },
  { name: 'Malshej Ghat', type: ['All', 'Trekking', 'Weekend'], image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85', price: 'INR 3,199' },
  { name: 'Kalsubai Peak', type: ['All', 'Trekking'], image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1000&q=85', price: 'INR 1,999' },
];

const testimonials = [
  {
    name: 'Priya Shah',
    location: 'Mumbai',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=85',
    review: 'WildTrail felt premium without becoming stiff. The guides were sharp, calm, and the whole trek moved beautifully.',
  },
  {
    name: 'Arvind Kulkarni',
    location: 'Pune',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=85',
    review: 'Our family trip had the rare mix of comfort, safety, and real wilderness. The planning was spotless.',
  },
  {
    name: 'Neha Menon',
    location: 'Nashik',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=85',
    review: 'The sunrise expedition was cinematic. Every detail felt curated, from pickup to the summit moment.',
  },
];

const gallery = [
  'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1487730116645-74489c95b41b?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=1000&q=85',
];

function AnimatedCounter({ value, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const run = (now) => {
      const progress = Math.min((now - start) / 1500, 1);
      setCount(Math.floor(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{count}{suffix}</>;
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linksLeft = ['Experiences', 'Destinations', 'Timeline'];
  const linksRight = ['Gallery', 'Impact', 'Contact'];

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/45 shadow-[0_18px_60px_rgba(34,34,34,.08)] backdrop-blur-2xl' : 'bg-transparent'}`}
    >
      <nav className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 text-sm font-medium tracking-wide text-[#222222] md:px-8">
        <div className="hidden items-center gap-9 md:flex">
          {linksLeft.map((item) => <a className="nav-link" href={`#${item.toLowerCase()}`} key={item}>{item}</a>)}
        </div>
        <a href="#home" className="text-center text-lg font-black uppercase tracking-[0.26em] text-[#7A4F45]">WildTrail</a>
        <div className="hidden items-center justify-end gap-9 md:flex">
          {linksRight.map((item) => <a className="nav-link" href={`#${item.toLowerCase()}`} key={item}>{item}</a>)}
        </div>
        <button className="ml-auto grid size-11 place-items-center rounded-full bg-white/50 md:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={20} />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-[#EAD9D2]/95 p-6 backdrop-blur-xl md:hidden">
            <button className="ml-auto grid size-11 place-items-center rounded-full bg-white/60" onClick={() => setOpen(false)} aria-label="Close menu">
              <X size={20} />
            </button>
            <div className="mt-14 grid gap-7 text-3xl font-black text-[#222222]">
              {[...linksLeft, ...linksRight].map((item) => (
                <a href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} key={item}>{item}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero() {
  const { scrollYProgress } = useScroll();
  const imageY = useTransform(scrollYProgress, [0, 0.25], [0, 90]);
  const textY = useTransform(scrollYProgress, [0, 0.25], [0, -70]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden px-5 pt-28 md:px-8">
      <motion.div style={{ y: textY }} className="pointer-events-none absolute left-1/2 top-[13vh] z-0 -translate-x-1/2 select-none text-[18vw] font-black uppercase leading-none tracking-normal text-[#7A4F45]/20">
        WildTrail
      </motion.div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-[.84fr_1.16fr]">
        <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="max-w-xl pt-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.34em] text-[#A75D4E]">Luxury eco-adventures for modern explorers</p>
          <h1 className="text-[clamp(4.4rem,11vw,9.4rem)] font-black leading-[.82] tracking-normal text-[#222222]">
            Escape The Ordinary
          </h1>
          <p className="mt-8 max-w-md text-lg leading-8 text-[#5F5F5F]">
            Discover unforgettable trekking, camping, and eco-tourism experiences designed for modern explorers.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a className="premium-button bg-[#7A4F45] text-white" href="#contact">Book A Trip <ArrowRight size={18} /></a>
            <a className="premium-button bg-white/60 text-[#222222]" href="#destinations">Explore Destinations <Compass size={18} /></a>
          </div>
        </motion.div>

        <motion.div style={{ y: imageY }} className="relative min-h-[560px] lg:min-h-[720px]">
          <motion.img
            initial={{ scale: 1.1, opacity: 0, rotate: -2 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="absolute inset-x-0 top-8 mx-auto h-[64vh] min-h-[460px] w-full rounded-[32px] object-cover shadow-[0_40px_100px_rgba(34,34,34,.25)] lg:h-[76vh]"
            src={heroImage}
            alt="Cinematic mountain landscape"
          />

          <motion.div animate={{ y: [0, -16, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="glass-card absolute left-0 top-[12%] w-64 overflow-hidden p-3">
            <div className="relative h-36 overflow-hidden rounded-[24px]">
              <img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1487730116645-74489c95b41b?auto=format&fit=crop&w=900&q=85" alt="Campfire video preview" />
              <button className="absolute inset-0 m-auto grid size-14 place-items-center rounded-full bg-white/80 text-[#7A4F45]" aria-label="Play preview">
                <Play size={20} fill="currentColor" />
              </button>
            </div>
            <p className="px-2 pt-3 text-sm font-bold text-[#222222]">Weekend escape preview</p>
          </motion.div>

          <motion.div animate={{ y: [0, 18, 0] }} transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }} className="glass-card absolute bottom-[25%] right-0 max-w-72 p-6">
            <p className="text-xs font-black uppercase tracking-[0.26em] text-[#A75D4E]">Journey Card</p>
            <h2 className="mt-3 text-3xl font-black leading-none text-[#222222]">Your Adventure Begins Here</h2>
            <a className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#7A4F45]" href="#experiences">Learn More <ArrowRight size={16} /></a>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card absolute bottom-7 left-1/2 grid w-[min(92vw,760px)] -translate-x-1/2 grid-cols-2 gap-4 p-5 md:grid-cols-4">
            {[
              [20, 'K+', 'Happy Travelers'],
              [12, '+', 'Years Experience'],
              [150, '+', 'Destinations'],
              [98, '%', 'Customer Satisfaction'],
            ].map(([num, suffix, label]) => (
              <div key={label}>
                <strong className="block text-3xl font-black text-[#222222]"><AnimatedCounter value={num} suffix={suffix} /></strong>
                <span className="text-xs font-semibold uppercase tracking-wide text-[#5F5F5F]">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <p className="mb-4 text-xs font-black uppercase tracking-[0.32em] text-[#A75D4E]">{eyebrow}</p>
      <h2 className="text-[clamp(3rem,7vw,6.6rem)] font-black leading-[.9] tracking-normal text-[#222222]">{title}</h2>
    </motion.div>
  );
}

function Experiences() {
  return (
    <section id="experiences" className="px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <SectionTitle eyebrow="Featured Experiences" title="Designed like a memory before it happens." />
          <div className="grid gap-5 md:grid-cols-2">
            {experiences.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -12, scale: 1.015 }}
                className="group overflow-hidden rounded-[32px] bg-white/38 shadow-[0_25px_80px_rgba(34,34,34,.1)]"
              >
                <div className="relative h-80 overflow-hidden">
                  <img className="h-full w-full object-cover transition duration-700 group-hover:scale-110" src={item.image} alt={item.title} />
                  <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-full bg-white/70 px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#222222] backdrop-blur-xl">
                    <span>{item.duration}</span>
                    <span>{item.difficulty}</span>
                    <span>{item.price}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-6">
                  <h3 className="text-3xl font-black text-[#222222]">{item.title}</h3>
                  <button className="grid size-12 place-items-center rounded-full bg-[#7A4F45] text-white" aria-label={`Explore ${item.title}`}>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DestinationExplorer() {
  const [active, setActive] = useState('All');
  const tabs = ['All', 'Camping', 'Trekking', 'Weekend', 'Family'];
  const filtered = useMemo(() => destinations.filter((item) => item.type.includes(active)), [active]);

  return (
    <section id="destinations" className="px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle eyebrow="Destination Explorer" title="Choose your terrain." />
          <div className="flex flex-wrap gap-2 rounded-full bg-white/32 p-2 backdrop-blur-xl">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`rounded-full px-5 py-3 text-sm font-bold transition ${active === tab ? 'bg-[#7A4F45] text-white shadow-xl' : 'text-[#222222] hover:bg-white/55'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                layout
                key={item.name}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                whileHover={{ y: -10 }}
                className="group relative h-96 overflow-hidden rounded-[32px]"
              >
                <img className="h-full w-full object-cover transition duration-700 group-hover:scale-110" src={item.image} alt={item.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <div className="absolute inset-x-6 bottom-6 text-white">
                  <p className="text-sm font-bold uppercase tracking-[0.24em] text-white/75">{item.price}</p>
                  <h3 className="mt-2 text-4xl font-black">{item.name}</h3>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const items = [
    ['Experienced Guides', 'Local experts who know the route, weather, pacing, and the quiet places worth pausing for.', Mountain],
    ['Safety First', 'Small groups, route briefings, backup plans, and calm field leadership on every adventure.', ShieldCheck],
    ['Affordable Packages', 'Premium-feeling getaways built for students, young professionals, families, and teams.', Sparkles],
    ['Eco-Friendly Adventures', 'Low-waste operations, local partners, and responsible travel practices on the trail.', Leaf],
  ];

  return (
    <section className="px-5 py-28 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_.95fr]">
        <div className="sticky top-28 h-fit">
          <SectionTitle eyebrow="Why Choose Us" title="Luxury in the planning. Wild in the experience." />
        </div>
        <div className="grid gap-4">
          {items.map(([title, text, Icon], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-90px' }}
              transition={{ delay: index * 0.08 }}
              className="glass-card flex gap-5 p-6"
            >
              <div className="grid size-14 shrink-0 place-items-center rounded-full bg-[#7A4F45] text-white"><Icon size={22} /></div>
              <div>
                <h3 className="text-2xl font-black text-[#222222]">{title}</h3>
                <p className="mt-2 leading-7 text-[#5F5F5F]">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const steps = ['Booking', 'Preparation', 'Travel', 'Adventure', 'Memories'];
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0.42, 0.64], ['0%', '100%']);

  return (
    <section id="timeline" className="overflow-hidden px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Travel Timeline" title="From idea to afterglow." align="center" />
        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-7 h-px bg-[#7A4F45]/20" />
          <motion.div style={{ width }} className="absolute left-0 top-7 h-px bg-[#A75D4E]" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
            {steps.map((step, index) => (
              <motion.div key={step} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="relative">
                <div className="mb-8 grid size-14 place-items-center rounded-full bg-white text-lg font-black text-[#7A4F45] shadow-xl">{index + 1}</div>
                <h3 className="text-2xl font-black text-[#222222]">{step}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5F5F5F]">A precise, calm step in the journey from city routine to trail memory.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((current) => (current + 1) % testimonials.length), 3800);
    return () => clearInterval(timer);
  }, []);

  const active = testimonials[index];

  return (
    <section className="px-5 py-28 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <SectionTitle eyebrow="Testimonials" title="The reviews sound like postcards." />
        <div className="relative min-h-[420px]">
          <AnimatePresence mode="wait">
            <motion.article
              key={active.name}
              initial={{ opacity: 0, x: 80, rotate: 2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: -80, rotate: -2 }}
              transition={{ duration: 0.55 }}
              className="glass-card p-8 md:p-10"
            >
              <div className="flex items-center gap-4">
                <img className="size-20 rounded-full object-cover" src={active.image} alt={active.name} />
                <div>
                  <h3 className="text-2xl font-black text-[#222222]">{active.name}</h3>
                  <p className="text-[#5F5F5F]">{active.location}</p>
                </div>
              </div>
              <div className="mt-8 flex gap-1 text-[#A75D4E]">
                {Array.from({ length: active.rating }).map((_, starIndex) => <Star key={starIndex} size={20} fill="currentColor" />)}
              </div>
              <p className="mt-7 text-3xl font-black leading-tight text-[#222222] md:text-5xl">"{active.review}"</p>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <SectionTitle eyebrow="Gallery" title="Frames from the wild side." />
        </div>
        <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
          {gallery.map((image, index) => (
            <motion.button
              key={image}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelected(image)}
              className="group mb-5 block w-full overflow-hidden rounded-[32px] bg-white/30 text-left shadow-[0_24px_70px_rgba(34,34,34,.1)]"
            >
              <img className={`w-full object-cover transition duration-700 group-hover:scale-110 ${index % 3 === 0 ? 'h-[520px]' : 'h-[360px]'}`} src={image} alt="WildTrail gallery" />
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-black/80 p-5" onClick={() => setSelected(null)}>
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="max-h-[88vh] w-full max-w-5xl rounded-[32px] object-cover" src={selected} alt="Expanded WildTrail gallery" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ImpactFaqContact() {
  const [openFaq, setOpenFaq] = useState(0);
  const faqs = [
    ['What should I carry for a trek?', 'Comfortable trekking shoes, a refillable bottle, light snacks, a rain layer, ID proof, and personal medicines.'],
    ['Are beginners welcome?', 'Yes. Every trip has a difficulty label, and beginner-friendly trips are paced for first-time trekkers.'],
    ['Is transportation included?', 'Selected trips include pickup and drop. The inclusion is shown clearly before booking.'],
    ['Are family trips available?', 'Yes. We curate low-intensity camping and nature experiences for families.'],
    ['What safety measures are followed?', 'Experienced guides, route checks, first-aid support, emergency contacts, and group briefings are standard.'],
  ];

  return (
    <>
      <section id="impact" className="px-5 py-28 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Sustainability Impact" title="The footprint we want to leave." align="center" />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              [18000, '+', 'Trees Planted', Trees],
              [32, 'T', 'Plastic Waste Collected', Leaf],
              [76, '+', 'Community Programs', Users],
            ].map(([num, suffix, label, Icon]) => (
              <motion.div key={label} whileHover={{ y: -8 }} className="glass-card p-8 text-center">
                <div className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-[#7A4F45] text-white"><Icon size={24} /></div>
                <strong className="text-6xl font-black text-[#222222]"><AnimatedCounter value={num} suffix={suffix} /></strong>
                <p className="mt-3 font-bold uppercase tracking-wide text-[#5F5F5F]">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-28 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.82fr_1.18fr]">
          <SectionTitle eyebrow="FAQ" title="Clear answers before the trail." />
          <div className="grid gap-3">
            {faqs.map(([question, answer], index) => (
              <div key={question} className="rounded-[28px] bg-white/35 p-5 backdrop-blur-xl">
                <button className="flex w-full items-center justify-between gap-5 text-left text-xl font-black text-[#222222]" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                  {question}
                  <ChevronDown className={`shrink-0 transition ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pt-4 leading-7 text-[#5F5F5F]">
                      {answer}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 py-28 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[32px] bg-[#222222] p-6 text-white md:p-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.32em] text-[#EAD9D2]">Contact</p>
            <h2 className="text-[clamp(3rem,7vw,6rem)] font-black leading-[.9] tracking-normal">Plan the trip people remember.</h2>
            <div className="mt-10 grid gap-5 text-white/80">
              <p className="flex items-center gap-3"><Phone size={18} /> +91 98765 43210</p>
              <p className="flex items-center gap-3"><Mail size={18} /> hello@wildtrailescapes.com</p>
              <p className="flex items-center gap-3"><MapPin size={18} /> Pune, Maharashtra</p>
            </div>
          </div>
          <form className="grid gap-5">
            {['Full Name', 'Email Address', 'Phone Number', 'Preferred Destination'].map((label) => (
              <label className="floating-field" key={label}>
                <input required placeholder=" " />
                <span>{label}</span>
              </label>
            ))}
            <label className="floating-field">
              <textarea required rows="5" placeholder=" " />
              <span>Tell us about your group, dates, and travel style</span>
            </label>
            <div className="grid gap-4 md:grid-cols-[1fr_auto]">
              <label className="floating-field">
                <input placeholder=" " />
                <span>Newsletter Email</span>
              </label>
              <button className="premium-button bg-[#EAD9D2] text-[#222222]" type="submit">Send Inquiry <ArrowRight size={18} /></button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer className="px-5 pb-10 pt-16 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 border-t border-[#222222]/15 pt-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <h2 className="text-3xl font-black uppercase tracking-[0.18em] text-[#7A4F45]">WildTrail</h2>
          <p className="mt-4 max-w-sm leading-7 text-[#5F5F5F]">Premium adventure travel, camping, trekking, and eco-tourism experiences for modern explorers.</p>
        </div>
        <div><h3 className="footer-title">Quick Links</h3><a href="#experiences">Experiences</a><a href="#destinations">Destinations</a><a href="#gallery">Gallery</a></div>
        <div><h3 className="footer-title">Services</h3><a>Camping</a><a>Trekking</a><a>Family Trips</a></div>
        <div><h3 className="footer-title">Social</h3><a className="inline-flex items-center gap-2"><Camera size={16} /> Instagram</a><a>Facebook</a><a>YouTube</a></div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-sm text-[#5F5F5F]">Copyright 2026 WildTrail Escapes. All rights reserved.</p>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#EAD9D2] text-[#222222]">
      <Nav />
      <Hero />
      <Experiences />
      <DestinationExplorer />
      <WhyChooseUs />
      <Timeline />
      <Testimonials />
      <Gallery />
      <ImpactFaqContact />
      <Footer />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
