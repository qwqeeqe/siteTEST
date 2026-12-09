import { useEffect, useState } from 'react';
import { Accessibility, ArrowUpRight, Mail, Send, MapPin, Award, Moon, Sun } from 'lucide-react';
import KineticGrid from '@/components/KineticGrid';
import ScrambleText from '@/components/ScrambleText';
import { profile } from '@/data';

function Mono({ children }: { children: string }) {
  return <span className="mono-tag">[ {children} ]</span>;
}

function SectionHeading({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="mb-12">
      <Mono>{tag}</Mono>
      <ScrambleText
        as="h2"
        text={title}
        className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl"
        speed={90}
      />
    </div>
  );
}

const NAV = [
  { id: 'about', label: 'Обо мне' },
  { id: 'achievements', label: 'Достижения' },
  { id: 'works', label: 'Мои работы' },
  { id: 'contact', label: 'Контакты' },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

interface HeaderProps {
  isLight: boolean;
  isAccessible: boolean;
  onThemeToggle: () => void;
  onAccessibilityToggle: () => void;
}

function Header({ isLight, isAccessible, onThemeToggle, onAccessibilityToggle }: HeaderProps) {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 md:flex-nowrap md:py-0">
        <button onClick={() => scrollTo('hero')} className="font-mono text-sm tracking-tight text-white" aria-label="На главную">
          {'<'}main{' />'}
        </button>
        <nav className="order-3 flex w-full items-center gap-5 overflow-x-auto pb-1 md:order-none md:w-auto md:gap-8 md:pb-0" aria-label="Основная навигация">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => scrollTo(n.id)} className="nav-link whitespace-nowrap">
              {n.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={onThemeToggle} className="icon-control" aria-label={isLight ? 'Включить тёмную тему' : 'Включить светлую тему'} title={isLight ? 'Тёмная тема' : 'Светлая тема'}>
            {isLight ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button onClick={onAccessibilityToggle} className={`accessibility-control ${isAccessible ? 'is-active' : ''}`} aria-pressed={isAccessible} aria-label="Включить версию для слабовидящих" title="Версия для слабовидящих">
            <Accessibility size={17} />
            <span className="hidden lg:inline">Для слабовидящих</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      <KineticGrid className="absolute inset-0 h-full w-full" />
      <div className="hero-vignette pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <div className="fade-up">
          <Mono>доступно для работы</Mono>
        </div>
        <ScrambleText
          as="h1"
          text={profile.name}
          speed={110}
          className="fade-up fade-up-1 mt-6 text-5xl font-black tracking-tighter sm:text-7xl md:text-8xl"
        />
        <p className="fade-up fade-up-2 mt-6 text-lg text-white/60 sm:text-xl">{profile.role}</p>
        <div className="fade-up fade-up-3 mt-10 flex flex-wrap items-center justify-center gap-4">
          {profile.monoTags.map((t) => (
            <Mono key={t}>{t}</Mono>
          ))}
        </div>
        <div className="fade-up fade-up-4 mt-12 flex flex-wrap items-center justify-center gap-4">
          <button onClick={() => scrollTo('works')} className="btn-primary">
            Смотреть работы
          </button>
          <button onClick={() => scrollTo('contact')} className="nav-link px-2 py-2">
            Связаться со мной →
          </button>
        </div>
      </div>
      <div className="hero-fade absolute inset-x-0 bottom-0 h-32" />
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeading tag="01 — обо мне" title="Кто я" />
        <div className="grid gap-10 md:grid-cols-5 md:gap-12">
          <div className="md:col-span-3">
            <p className="text-lg leading-relaxed text-white/70">{profile.about}</p>
            <div className="education-card mt-8 flex flex-col gap-5 rounded-xl border border-white/10 p-5 sm:flex-row sm:items-center">
              <div className="education-logo-wrap flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg sm:h-28 sm:w-28">
                <img src="./image.png" alt="Логотип Саянского техникума Стэми" className="h-full w-full object-contain" />
              </div>
              <div>
                <span className="mono-tag">сейчас обучаюсь</span>
                <h3 className="mt-2 text-xl font-bold tracking-tight">Саянский техникум Стэми</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">Получаю образование и развиваю навыки в сфере цифровых технологий.</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 md:col-span-2">
            {profile.aboutFacts.map((f) => (
              <div key={f.label} className="card rounded-xl p-6">
                <div className="text-4xl font-black tracking-tight text-white">{f.value}</div>
                <div className="mono-tag mt-1">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="relative border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeading tag="02 — достижения" title="Мои достижения" />
        <div className="grid gap-4 sm:grid-cols-2">
          {profile.achievements.map((a) => (
            <div key={a.title} className="card group rounded-xl p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-colors group-hover:border-[#0070f3]/50">
                  <Award size={20} className="text-white/70 transition-colors group-hover:text-white" />
                </div>
                <span className="mono-tag">{a.year}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Works() {
  return (
    <section id="works" className="relative border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeading tag="03 — портфолио" title="Мои работы" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profile.works.map((w) => (
            <div key={w.title} className="card group cursor-pointer overflow-hidden rounded-xl">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={w.img} alt={w.title} loading="lazy" referrerPolicy="no-referrer" className="work-img h-full w-full object-cover" />
                <span className="mono-tag absolute left-3 top-3 rounded-md bg-black/70 px-2 py-1 backdrop-blur">
                  {w.tag}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold tracking-tight">{w.title}</h3>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{w.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeading tag="04 — контакты" title="Как со мной связаться" />
        <div className="flex max-w-xl flex-col gap-4">
            <a href={`mailto:${profile.contacts.email}`} className="card flex items-center gap-4 rounded-xl p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                <Mail size={20} className="text-white/70" />
              </div>
              <div>
                <div className="mono-tag">почта</div>
                <div className="link-glow text-sm font-medium">{profile.contacts.email}</div>
              </div>
            </a>
            <a href={profile.socials[0].href} target="_blank" rel="noreferrer" className="card flex items-center gap-4 rounded-xl p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                <Send size={20} className="text-white/70" />
              </div>
              <div>
                <div className="mono-tag">telegram</div>
                <div className="link-glow text-sm font-medium">{profile.contacts.telegram}</div>
              </div>
            </a>
            <div className="flex items-center gap-4 rounded-xl border border-white/5 p-5">
              <MapPin size={20} className="text-white/40" />
              <span className="text-sm text-white/60">{profile.contacts.location}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-5">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="nav-link">
                  {s.label} ↗
                </a>
              ))}
            </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <span className="mono-tag">© {new Date().getFullYear()} — все права защищены</span>
        <div className="flex gap-6">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => scrollTo(n.id)} className="nav-link !text-xs">
              {n.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [isLight, setIsLight] = useState(false);
  const [isAccessible, setIsAccessible] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme');
    const savedAccessibility = window.localStorage.getItem('portfolio-accessibility');
    if (savedTheme === 'light') setIsLight(true);
    if (savedAccessibility === 'true') setIsAccessible(true);
  }, []);

  const toggleTheme = () => {
    setIsLight((current) => {
      const next = !current;
      window.localStorage.setItem('portfolio-theme', next ? 'light' : 'dark');
      return next;
    });
  };

  const toggleAccessibility = () => {
    setIsAccessible((current) => {
      const next = !current;
      window.localStorage.setItem('portfolio-accessibility', String(next));
      return next;
    });
  };

  return (
    <div className={`site-shell min-h-screen ${isLight ? 'theme-light' : 'theme-dark'} ${isAccessible ? 'accessibility-mode' : ''}`}>
      <Header isLight={isLight} isAccessible={isAccessible} onThemeToggle={toggleTheme} onAccessibilityToggle={toggleAccessibility} />
      <main>
        <Hero />
        <About />
        <Achievements />
        <Works />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
