import { Link } from 'react-router-dom';
import './ProjectTabuletta.css';

const base='/images/tabuletta-';
const details=[
 {title:'Напоминание запускает работу команды',text:'За 21 день до окончания рецепта бот публикует задачу в общем чате. Пока её не взяли в работу, напоминание повторяется ежедневно. После назначения ответственного команда видит его имя, а повторное нажатие не меняет владельца задачи.'},
 {title:'Продление замыкает цикл',text:'Сотрудник указывает новую дату окончания. Система пересчитывает следующий период напоминаний и убирает кнопки у выполненной задачи. Приём можно завершить отдельно — история сохранится, а уведомления прекратятся.'},
 {title:'Быстрый ввод без ожидания Google',text:'Форма закрывается сразу после сохранения запроса на устройстве. Отправка идёт в фоне, а интерфейс отдельно показывает подтверждение сервера. Незавершённый запрос восстанавливается при следующем открытии на том же устройстве; постоянный ID защищает от дублей.'},
 {title:'Доступ и согласованность изменений',text:'Vercel проверяет подпись Telegram Mini App, Apps Script принимает подписанные запросы. Доступ выдаётся по Telegram ID. Блокировка операций и версии записей защищают от одновременных изменений и действий через старые кнопки.'},
];

function Architecture(){return <figure className="ptb__architecture">
 <svg viewBox="0 0 1000 470" role="img" aria-labelledby="ptb-arch-title ptb-arch-desc">
  <title id="ptb-arch-title">Внутренняя структура Tabuletta</title>
  <desc id="ptb-arch-desc">Telegram-бот и Mini App отправляют запросы в Vercel. Vercel проверяет пользователя и передаёт подписанный запрос в Google Apps Script. Apps Script читает и обновляет Google Sheets, рассчитывает сроки и отправляет уведомления в Telegram. Команда использует VPN для доступа к сервисам.</desc>
  <defs><marker id="ptb-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse"><path d="M0 0 7 3.5 0 7" fill="none" stroke="currentColor"/></marker></defs>
  <g className="ptb__arch-lines" fill="none" stroke="currentColor" strokeWidth="1.3" markerEnd="url(#ptb-arrow)">
   <path d="M250 115H300V195H350"/>
   <path d="M250 275H300V195"/>
   <path d="M580 195H705" markerStart="url(#ptb-arrow)"/>
   <path d="M820 245V345" markerStart="url(#ptb-arrow)"/>
   <path d="M820 145V50H135V70"/>
  </g>
  <g className="ptb__arch-nodes">
   <rect x="20" y="70" width="230" height="90" rx="8"/>
   <rect x="20" y="230" width="230" height="90" rx="8"/>
   <rect x="350" y="145" width="230" height="100" rx="8"/>
   <rect x="705" y="145" width="230" height="100" rx="8"/>
   <rect x="705" y="345" width="230" height="90" rx="8"/>
  </g>
  <g className="ptb__arch-title">
   <text x="45" y="109">Telegram-бот</text><text x="45" y="269">Mini App</text>
   <text x="375" y="187">Vercel</text><text x="730" y="187">Google Apps Script</text>
   <text x="730" y="385">Google Sheets</text>
  </g>
  <g className="ptb__arch-label">
   <text x="45" y="135">Общий чат · действия</text><text x="45" y="295">Ввод · поиск · статусы</text>
   <text x="375" y="215">Webhook · проверка подписи</text><text x="730" y="215">Правила · расписание · запись</text>
   <text x="730" y="411">Назначения · сотрудники · история</text>
   <text x="278" y="137">HTTPS</text><text x="598" y="179">HMAC</text>
   <text x="834" y="298">Чтение / запись</text><text x="372" y="36">Уведомления и обновление сообщений</text>
   <text x="20" y="380">Доступ команды через VPN</text><text x="20" y="408">VPN — условие доступа к сервисам,</text><text x="20" y="430">а не отдельный компонент бэкенда.</text>
  </g>
 </svg>
 <figcaption>Таблица хранит данные. Apps Script выполняет правила и расписание. Vercel связывает Telegram с серверной логикой.</figcaption>
 </figure>;}

export default function ProjectTabuletta(){return <article className="ptb">
 <div className="ptb__wrap">
  <Link to="/" state={{scrollTo:'projects'}} className="ptb__back">Назад к проектам</Link>
  <header className="ptb__hero">
   <div><div className="ptb__eyebrow">Заказной проект · автоматизация <span>2026</span></div>
    <h1>Tabuletta<span>Рецептурный контроль</span></h1>
    <p className="ptb__lead">Telegram Mini App и бот для хосписа и дома престарелых. Помогает медицинской команде вовремя продлевать рецепты и видеть, кто отвечает за задачу.</p>
    <p className="ptb__hero-note">От добавления назначения до следующего цикла продления — в одном рабочем процессе.</p>
   </div>
   <figure className="ptb__hero-screen"><div className="ptb__phone"><span className="ptb__phone-camera" aria-hidden="true"/><div className="ptb__phone-screen"><img src={`${base}list.webp`} alt="Демонстрационный список назначений в Tabuletta" width="402" height="1183" fetchPriority="high"/></div><span className="ptb__phone-home" aria-hidden="true"/></div><figcaption>Mini App · демонстрационные данные</figcaption></figure>
  </header>
  <div className="ptb__facts">
   <div><strong>21 день</strong><span>до окончания рецепта — начало напоминаний</span></div>
   <div><strong>Один чат</strong><span>статусы и ответственные видны команде</span></div>
   <div><strong>Без VPS</strong><span>инфраструктура на бесплатных тарифах</span></div>
  </div>
  <section className="ptb__brief">
   <h2>Задача</h2><div><p>Заказчику нужен был небольшой рабочий инструмент для медицинской команды: учитывать сроки рецептов, напоминать о продлении и исключить ситуацию, когда все видят задачу, но никто не отвечает за неё.</p>
    <p>Ограничения определили архитектуру: без платного сервера и отдельной базы данных, с привычной Google Таблицей и доступом к сервисам через VPN. Я разработал интерфейс, бота, серверную логику, интеграцию и развёртывание.</p></div>
  </section>
  <section className="ptb__section">
   <div className="ptb__section-head"><p className="ptb__eyebrow">Рабочий сценарий</p><h2>У каждого рецепта — следующий шаг</h2></div>
   <ol className="ptb__flow"><li><strong>Добавить</strong><p>Пациент, препарат, дозировка и дата окончания.</p></li><li><strong>Напомнить</strong><p>За 21 день задача появляется в общем чате.</p></li><li><strong>Взять в работу</strong><p>Коллеги видят ответственного и общий статус.</p></li><li><strong>Продлить</strong><p>Новая дата запускает следующий цикл.</p></li></ol>
   <div className="ptb__screens">
    <figure><div className="ptb__phone"><span className="ptb__phone-camera" aria-hidden="true"/><div className="ptb__phone-screen"><img src={`${base}form.webp`} width="395" height="947" loading="lazy" alt="Форма добавления назначения: пациент, препарат, дозировка и дата"/></div><span className="ptb__phone-home" aria-hidden="true"/></div><figcaption>Ввод назначения в Mini App. Ожидающие отправки данные сохраняются на устройстве.</figcaption></figure>
    <figure><div className="ptb__phone"><span className="ptb__phone-camera" aria-hidden="true"/><div className="ptb__phone-screen"><img src={`${base}chat.webp`} width="410" height="1000" loading="lazy" alt="Демонстрация уведомления бота и статуса ответственного в общем чате"/></div><span className="ptb__phone-home" aria-hidden="true"/></div><figcaption>Макет сообщения в общем чате: одна задача и видимый всей команде ответственный.</figcaption></figure>
   </div>
  </section>
  <section className="ptb__section">
   <div className="ptb__section-head"><p className="ptb__eyebrow">Архитектура</p><h2>Три сервиса вместо отдельного сервера</h2><p>Vercel принимает события Telegram, Apps Script управляет назначениями, Google Sheets хранит рабочие данные. Ежедневная проверка сроков работает по расписанию Google и не требует открытого Mini App.</p></div>
   <Architecture/>
  </section>
  <section className="ptb__section"><div className="ptb__section-head"><p className="ptb__eyebrow">Реализация</p><h2>Автоматизация с учётом сбоев и работы команды</h2></div>
   <div className="ptb__details">{details.map(d=><div key={d.title}><h3>{d.title}</h3><p>{d.text}</p></div>)}</div>
  </section>
  <section className="ptb__result"><h2>Результат</h2><p>Рабочее приложение подключено к команде заказчика. Назначения, ответственные и сроки собраны в одном месте, а напоминания и повторные циклы запускаются автоматически.</p></section>
  <section className="ptb__stack"><h2>Стек</h2><ul>{['JavaScript','Telegram Mini Apps','Telegram Bot API','Node.js','Vercel Functions','Google Apps Script','Google Sheets','HMAC','LocalStorage'].map(t=><li key={t}>{t}</li>)}</ul></section>
  <footer className="ptb__footer"><span>Tabuletta · инструмент для медицинской команды</span><Link to="/" state={{scrollTo:'projects'}}>Все проекты</Link></footer>
 </div>
 </article>;}
