import ShaderBackground from './ShaderBackgroundClouds';
import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import styles from './Projects.module.css';
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiArrowRight } from 'react-icons/fi';

const projects = [
  {
    title: 'Tabuletta — рецептурный контроль',
    year: '2026',
    description: 'Заказной Telegram Mini App и бот для хосписа и дома престарелых. Автоматические напоминания о продлении рецептов, ответственные и повторные циклы. Vercel, Apps Script и Google Sheets — без отдельного платного сервера.',
    tags: ['Telegram Mini App', 'Node.js', 'Google Apps Script'],
    link: '/projects/tabuletta',
    image: '/images/tabuletta-overview.webp',
    placeholder: '#262626',
    slug: 'tabuletta',
  },
  {
    title: 'VetRemote — CRM-система',
    year: '2026',
    description: 'Рабочая CRM для ветеринарных врачей: картотека пациентов, календарь приёмов, конструктор анкет и авто-напоминания. Дизайн, весь фронтенд, схема БД, авторизация и архитектура — моя работа. Мультитенантность, 17 моделей, zero-downtime миграции.',
    tags: ['Flask', 'PostgreSQL', 'SQLAlchemy', 'Jinja2'],
    link: 'https://www.vet-remote.ru/',
    video: '/videos/vetremote-comercial.mp4',
    placeholder: '#12203a',
    slug: 'vetcrm',
  },
  {
    title: 'Карточная онлайн игра 1vs1',
    year: '2026',
    description: 'Мультиплеерная карточная игра в реальном времени. Матчмейкинг, состояния сессий, анимации.',
    tags: ['JavaScript', 'API', 'LocalStorage'],
    link: 'https://voidrealm-battles.vercel.app/',
    video: '/videos/voidrealm-2.mp4',
    placeholder: '#1a1500',
    slug: 'voidrealm',
  },
  {
    title: 'Сайт ветеринарного врача-невролога',
    year: '2026',
    description: 'Коммерческий сайт для реального специалиста с онлайн-записью через мою CRM VetRemote. Статический экспорт Next.js на хостинге Рег.ру, SEO под Google и Яндекс (JSON-LD, OpenGraph, sitemap), дизайн-система на Tailwind v4.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Motion'],
    link: 'https://proshkina-vet.ru',
    video: '/videos/proshkina.mp4',
    placeholder: '#0f1826',
    slug: 'proshkina',
  },
  {
    title: 'JavaScript. Разработка веб-интерфейсов',
    year: '2026',
    description: 'Кекстаграм — сервис просмотра изображений. Пользователям предоставлена возможность загружать свои фотографии или просматривать фотографии, загруженные ранее другими пользователями. Интерактивное приложение с внешним API и LocalStorage. Динамичный UI без фреймворков.',
    tags: ['JavaScript', 'API', 'LocalStorage'],
    link: 'https://argonautden.github.io/2564453-kekstagram-2/',
    video: '/videos/Kekstagram.mp4',
    placeholder: '#1a1500',
    slug: 'kekstagram',
  },
  {
    title: 'Рекламный лендинг CRM-сервиса',
    year: '2026',
    description: 'Первая в России CRM с современным интерфейсом для практикующих ветврачей — картотека, календарь, онлайн-запись и анкеты. Кастомная дизайн-система на CSS-переменных, 6 собственных UI-мокапов, продуманная воронка от Hero до Pricing.',
    tags: ['React', 'TypeScript', 'Tailwind', 'shadcn/ui'],
    link: 'https://vetremote.ru',
    video: '/videos/video-remote.mp4',
    placeholder: '#0f1826',
    slug: 'vetremote',
  },
  {
    title: 'Адаптивная вёрстка и автоматизация',
    year: '2025',
    description: 'Адаптивность сетки: мобильная, планшетная и десктопная версии. Методология БЭМ, препроцессор: Sass. Адаптивность графики: ретинизация, векторные изображения',
    tags: ['БЭМ', 'Адаптивность', 'Flexbox'],
    link: 'https://htmlacademy-adaptive.github.io/2564453-cat-energy-2/',
    video: '/videos/Energy.mp4',
    placeholder: '#1a0a2e',
    slug: 'catenergy',
  },
  {
    title: 'Interactive Portfolio Website',
    year: '2026',
    description: 'Кастомный fragment shader с процедурным FBM-шумом, облаками и mouse-parallax эффектом, Оптимизация WebGL',
    tags: ['React', 'Three.js', 'WebGL / GLSL', 'Canvas API', 'Framer Motion', 'Vite'],
    link: 'https://portfolio-denisrdv.vercel.app',
    video: '/videos/potfolio.mp4',
    placeholder: '#1a1500',
    slug: 'portfolio',
  },
  {
    title: 'HTML и CSS. Профессиональная вёрстка сайтов',
    year: '2025',
    description: 'Лендинг с нуля — только HTML и CSS3.',
    tags: ['CSS3', 'HTML5'],
    link: 'https://argonautden.github.io/2564453-sedona-2',
    video: '/videos/Sedona.mp4',
    placeholder: '#1a1a2e',
    slug: 'sedona',
  }
];

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const videoRefs = useRef([]);

  const handleMouseEnter = useCallback((i) => {
    setActiveIndex(i);
    const video = videoRefs.current[i];
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  }, []);

  const handleMouseLeave = useCallback((i) => {
    setActiveIndex(null);
    const video = videoRefs.current[i];
    if (video) {
      video.pause();
    }
  }, []);

  return (
    <section id="projects" className={styles.projects}>
      <ShaderBackground />

      <div className={styles.header}>
        <span className={styles.label}>Кейсы/</span>
        <h2 className={styles.title}>Проекты</h2>
      </div>

      <div className={styles.listWrap}>
        <ul className={styles.list}>
            {projects.map((project, i) => (
              <motion.li
                key={i}
                className={`${styles.item} ${activeIndex === i ? styles.itemActive : ''}`}
                onMouseEnter={() => handleMouseEnter(i)}
                onMouseLeave={() => handleMouseLeave(i)}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
            
                {/* Заменяем внешний <a> на внутренний <Link> если есть slug */}
                {project.slug ? (
                  <Link to={`/projects/${project.slug}`} className={styles.itemLink}>
                    <span className={styles.num}>0{i + 1}</span>
            
                    <span className={styles.name}>
                      {project.title.split(' ').map((word, wi) => (
                        <motion.span
                          key={wi}
                          className={styles.word}
                          transition={{ duration: 0.15, delay: wi * 0.03 }}
                        >
                          {word}
                          {wi < project.title.split(' ').length - 1 ? '\u00A0' : ''}
                        </motion.span>
                      ))}
                    </span>
            
                    <span className={styles.tags}>
                      {project.tags.join(' · ')}
                    </span>
            
                    <span className={styles.meta}>
                      <span className={styles.year}>{project.year}</span>
                      <span className={styles.arrow}><FiArrowUpRight /></span>
                    </span>
                  </Link>
                ) : (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.itemLink}
                  >
                    <span className={styles.num}>0{i + 1}</span>
            
                    <span className={styles.name}>
                      {project.title.split(' ').map((word, wi) => (
                        <motion.span
                          key={wi}
                          className={styles.word}
                          transition={{ duration: 0.15, delay: wi * 0.03 }}
                        >
                          {word}
                          {wi < project.title.split(' ').length - 1 ? '\u00A0' : ''}
                        </motion.span>
                      ))}
                    </span>
            
                    <span className={styles.tags}>
                      {project.tags.join(' · ')}
                    </span>
            
                    <span className={styles.meta}>
                      <span className={styles.year}>{project.year}</span>
                      <span className={styles.arrow}><FiArrowUpRight /></span>
                    </span>
                  </a>
                )}
            
                {/* Раскрывающаяся панель: описание слева + видео справа */}
                <div className={styles.desc}>
                  <div className={styles.descInner}>
                    <div className={styles.descLeft}>
                      <p className={styles.descText}>{project.description}</p>
            
                      {/* Кнопку "Подробнее" заменяем на ссылку если есть slug */}
                      {project.slug ? (
                        <Link to={`/projects/${project.slug}`} className={styles.moreBtn}>
                          <span>Подробнее</span>
                          <span className={styles.moreBtnArrow}><FiArrowRight /></span>
                        </Link>
                      ) : (
                        <button className={styles.moreBtn} disabled>
                          <span>Подробнее</span>
                          <span className={styles.moreBtnArrow}><FiArrowRight /></span>
                        </button>
                      )}
                    </div>
            
                    {/* Видео или превью справа */}
                    <div className={styles.descRight}>
                      {project.image ? (<img src={project.image} alt="Интерфейс Tabuletta на демонстрационных данных" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}} loading="lazy" />) : project.video ? (
                        <video
                          ref={el => void (videoRefs.current[i] = el)}
                          src={project.video}
                          className={styles.inlineVideo}
                          muted
                          loop
                          playsInline
                          preload="metadata"
                        />
                      ) : (
                        <div
                          className={styles.inlinePlaceholder}
                          style={{ background: project.placeholder }}
                        >
                          <span className={styles.previewLabel}>{project.title}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
            
                {/* линия заполнения и тд... */}
                <div className={styles.line}>
                  <motion.div
                    className={styles.lineFill}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1 + 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.li>
            ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;