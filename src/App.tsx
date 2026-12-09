import { useEffect, useState } from 'react';
import {
  Moon,
  Sun,
  Eye,
  Mail,
  Send,
  MapPin,
  ArrowRight,
  Award,
  BadgeCheck,
  Rocket,
  Star,
  GraduationCap,
  X,
  ShoppingCart,
  LayoutGrid,
  Building2,
  Search,
  LayoutDashboard,
  BookOpen,
} from 'lucide-react';
import { navItems, profile, scrollToSection } from '@/data';
import {
  MonoTag,
  ParticleField,
  SectionHeading,
  Typewriter,
} from '@/components/shared';

const achievementIcons = [Award, BadgeCheck, Rocket, Star];
const workIcons = [ShoppingCart, LayoutGrid, Building2, Search, LayoutDashboard, BookOpen];

function DetailModal({
  title,
  subtitle,
  icon: Icon,
  details,
  onClose,
}: {
  title: string;
  subtitle: string;
  icon: typeof Award;
  details: string[];
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="modal-overlay fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="modal-card relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="modal-close absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5"
          aria-label="Закрыть"
        >
          <X size={18} />
        </button>
        <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/5">
          <Icon size={26} className="text-white/70" />
        </div>
        <MonoTag>{subtitle}</MonoTag>
        <h3 className="mt-2 pr-10 text-2xl font-bold tracking-tight text-white">{title}</h3>
        <div className="mt-5 flex flex-col gap-4">
          {details.map((paragraph, i) => (
            <p key={i} className="text-sm leading-relaxed text-white/60">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function WorkIcon({ icon: Icon }: { icon: typeof ShoppingCart }) {
  return (
    <Icon
      size={64}
      strokeWidth={1.2}
      className="text-white/25 transition-colors duration-500 group-hover:text-white/70"
    />
  );
}
function Header({
  isLight,
  isAccessible,
  onThemeToggle,
  onAccessibilityToggle,
}: {
  isLight: boolean;
  isAccessible: boolean;
  onThemeToggle: () => void;
  onAccessibilityToggle: () => void;
}) {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-white/5">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 md:flex-nowrap md:py-0">
        <button
          onClick={() => scrollToSection('hero')}
          className="font-mono text-sm tracking-tight text-white"
          aria-label="На главную"
        >
          {'<main />'}
        </button>
        <nav
          className="order-3 flex w-full items-center gap-5 overflow-x-auto pb-1 md:order-none md:w-auto md:gap-8 md:pb-0"
          aria-label="Основная навигация"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="nav-link whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={onThemeToggle}
            className="icon-control"
            aria-label={isLight ? 'Включить тёмную тему' : 'Включить светлую тему'}
            title={isLight ? 'Тёмная тема' : 'Светлая тема'}
          >
            {isLight ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button
            onClick={onAccessibilityToggle}
            className={`accessibility-control ${isAccessible ? 'is-active' : ''}`}
            aria-pressed={isAccessible}
            aria-label="Включить версию для слабовидящих"
            title="Версия для слабовидящих"
          >
            <Eye size={17} />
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
      <ParticleField className="absolute inset-0 h-full w-full" />
      <div className="hero-vignette pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <div className="fade-up">
          <MonoTag>доступно для работы</MonoTag>
        </div>
        <Typewriter
          as="h1"
          text={profile.name}
          speed={110}
          className="fade-up fade-up-1 mt-6 text-5xl font-black tracking-tighter sm:text-7xl md:text-8xl"
        />
        <p className="fade-up fade-up-2 mt-6 text-lg text-white/60 sm:text-xl">
          {profile.role}
        </p>
        <div className="fade-up fade-up-3 mt-10 flex flex-wrap items-center justify-center gap-4">
          {profile.monoTags.map((tag) => (
            <MonoTag key={tag}>{tag}</MonoTag>
          ))}
        </div>
        <div className="fade-up fade-up-4 mt-12 flex flex-wrap items-center justify-center gap-4">
          <button onClick={() => scrollToSection('works')} className="btn-primary">
            Смотреть работы
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="nav-link px-2 py-2"
          >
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
                <GraduationCap size={48} className="text-black/70" />
              </div>
              <div>
                <MonoTag>сейчас обучаюсь</MonoTag>
                <h3 className="mt-2 text-xl font-bold tracking-tight">
                  Саянский техникум Стэми
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  Получаю образование и развиваю навыки в сфере цифровых технологий.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 md:col-span-2">
            {profile.aboutFacts.map((fact) => (
              <div key={fact.label} className="card rounded-xl p-6">
                <div className="text-4xl font-black tracking-tight text-white">
                  {fact.value}
                </div>
                <div className="mono-tag mt-1">{fact.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <section id="achievements" className="relative border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeading tag="02 — достижения" title="Мои достижения" />
        <div className="grid gap-4 sm:grid-cols-2">
          {profile.achievements.map((item, i) => {
            const Icon = achievementIcons[i % achievementIcons.length];
            return (
              <div
                key={item.title}
                onClick={() => setSelected(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelected(i);
                }}
                className="card group cursor-pointer rounded-xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-colors group-hover:border-[#0070f3]/50">
                    <Icon
                      size={20}
                      className="text-white/70 transition-colors group-hover:text-white"
                    />
                  </div>
                  <MonoTag>{item.year}</MonoTag>
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{item.desc}</p>
                <span className="mono-tag mt-4 inline-block text-[#0070f3]">подробнее →</span>
              </div>
            );
          })}
        </div>
      </div>
      {selected !== null && (
        <DetailModal
          title={profile.achievements[selected].title}
          subtitle={profile.achievements[selected].year}
          icon={achievementIcons[selected % achievementIcons.length]}
          details={profile.achievements[selected].details}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}

function Works() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <section id="works" className="relative border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeading tag="03 — портфолио" title="Мои работы" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profile.works.map((work, i) => (
            <div
              key={work.title}
              onClick={() => setSelected(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setSelected(i);
              }}
              className="card group cursor-pointer overflow-hidden rounded-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="work-media flex h-full w-full items-center justify-center">
                  <WorkIcon icon={workIcons[i % workIcons.length]} />
                </div>
                <span className="mono-tag absolute left-3 top-3 rounded-md bg-black/70 px-2 py-1 backdrop-blur">
                  {work.tag}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold tracking-tight">{work.title}</h3>
                  <ArrowRight
                    size={18}
                    className="shrink-0 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{work.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selected !== null && (
        <DetailModal
          title={profile.works[selected].title}
          subtitle={profile.works[selected].tag}
          icon={workIcons[selected % workIcons.length]}
          details={profile.works[selected].details}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeading tag="04 — контакты" title="Как со мной связаться" />
        <div className="flex max-w-xl flex-col gap-4">
          <a
            href={`mailto:${profile.contacts.email}`}
            className="card flex items-center gap-4 rounded-xl p-5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5">
              <Mail size={20} className="text-white/70" />
            </div>
            <div>
              <div className="mono-tag">почта</div>
              <div className="link-glow text-sm font-medium">
                {profile.contacts.email}
              </div>
            </div>
          </a>
          <a
            href={profile.socials[0].href}
            target="_blank"
            rel="noreferrer"
            className="card flex items-center gap-4 rounded-xl p-5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5">
              <Send size={20} className="text-white/70" />
            </div>
            <div>
              <div className="mono-tag">telegram</div>
              <div className="link-glow text-sm font-medium">
                {profile.contacts.telegram}
              </div>
            </div>
          </a>
          <div className="flex items-center gap-4 rounded-xl border border-white/5 p-5">
            <MapPin size={20} className="text-white/40" />
            <span className="text-sm text-white/60">{profile.contacts.location}</span>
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
        <MonoTag>© {new Date().getFullYear()} — все права защищены</MonoTag>
        <div className="flex gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="nav-link !text-xs"
            >
              {item.label}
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
    if (localStorage.getItem('portfolio-theme') === 'light') setIsLight(true);
    if (localStorage.getItem('portfolio-accessibility') === 'true')
      setIsAccessible(true);
  }, []);

  const toggleTheme = () =>
    setIsLight((v) => {
      const next = !v;
      localStorage.setItem('portfolio-theme', next ? 'light' : 'dark');
      return next;
    });

  const toggleAccessibility = () =>
    setIsAccessible((v) => {
      const next = !v;
      localStorage.setItem('portfolio-accessibility', String(next));
      return next;
    });

  return (
    <div
      className={`site-shell min-h-screen ${isLight ? 'theme-light' : 'theme-dark'} ${
        isAccessible ? 'accessibility-mode' : ''
      }`}
    >
      <Header
        isLight={isLight}
        isAccessible={isAccessible}
        onThemeToggle={toggleTheme}
        onAccessibilityToggle={toggleAccessibility}
      />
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
