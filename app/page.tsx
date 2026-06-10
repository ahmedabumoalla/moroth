import ContactForm from "./components/ContactForm";

const galleryImages = [
  {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Rijal%20Almaa%20village%202021.jpg",
    alt: "قرية رجال ألمع التراثية في عسير"
  },
  {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Ushaiger%20Heritage%20Village%2C%20Najd%2C%20Saudi%20Arabia.jpg",
    alt: "قرية أشيقر التراثية في نجد"
  },
  {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Old%20Jeddah%20%28Al%20Balad%29%20architecture%203%20Feb%202022.jpg",
    alt: "عمارة جدة التاريخية البلد"
  },
  {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/At-Turaif%20District%20of%20Diriyah%2C%20Saudi%20Arabia.jpg",
    alt: "حي الطريف في الدرعية التاريخية"
  },
  {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Hegra%2C%20Al-Ula%2C%20Saudi%20Arabia.png",
    alt: "الحِجر في العلا"
  }
];

const stats = [
  { value: "3", label: "مشاريع" },
  { value: "25", label: "متطوع" },
  { value: "1252", label: "مستفيد" }
];

const projects = [
  {
    title: "حكايات الأجداد",
    partner: "بالتعاون مع بيت الثقافة",
    description:
      "برنامج يهدف إلى توثيق القصص والتجارب والروايات التي عاشها كبار السن وتحويلها إلى محتوى رقمي يحفظ الذاكرة الوطنية وينقل الخبرات والقيم للأجيال القادمة."
  },
  {
    title: "تاريخ منطقة عسير",
    partner: "بالتعاون مع المركز التاريخي بجامعة الملك خالد",
    description:
      "مشروع معرفي يسلط الضوء على تاريخ منطقة عسير وأبرز محطاتها الحضارية والاجتماعية والثقافية من خلال محتوى موثق يساعد الشباب على فهم تاريخ منطقتهم والاعتزاز بهويتهم."
  },
  {
    title: "حكاية مكان",
    partner: "",
    description:
      "مبادرة تفاعلية تستعرض المعالم والمواقع التراثية وقصصها التاريخية وما ارتبط بها من أحداث وشخصيات لتقديم تجربة معرفية ممتعة تعيد إحياء الذاكرة المكانية للمجتمع."
  }
];


const projectMoments = [
  {
    src: "/projects/moroth-event-01.jpeg",
    alt: "حضور إحدى فعاليات موروث الثقافية",
    title: "لقاءات حكايات الأجداد"
  },
  {
    src: "/projects/moroth-event-02.jpeg",
    alt: "صورة جماعية من فريق وشركاء موروث",
    title: "شركاء ومتطوعو موروث"
  },
  {
    src: "/projects/moroth-event-03.jpeg",
    alt: "متحدث في فعالية موروث",
    title: "توثيق الرواية الشفهية"
  },
  {
    src: "/projects/moroth-event-04.jpeg",
    alt: "حضور شبابي في فعالية ثقافية",
    title: "مجتمع يهتم بالذاكرة"
  },
  {
    src: "/projects/moroth-event-05.jpeg",
    alt: "عرض تقديمي ضمن مشاركة ثقافية",
    title: "موروث في المنصات الثقافية"
  }
];

const socials = [
  { label: "X", href: "https://x.com/morothksa" },
  { label: "Instagram", href: "https://instagram.com/morothksa" },
  { label: "TikTok", href: "https://tiktok.com/@morothksa" }
];

export default function Home() {
  const loopedImages = [...galleryImages, ...galleryImages];

  return (
    <main>
      <section className="hero" id="home">
        <div className="nav-shell">
          <a className="mini-brand" href="#home" aria-label="العودة للرئيسية">
            <img src="/logo-moroth.png" alt="شعار موروث" />
          </a>
          <nav aria-label="روابط المنصة">
            <a href="#story">الحكاية</a>
            <a href="#projects">المشاريع</a>
            <a href="#moments">التوثيق</a>
            <a href="#contact">تواصل معنا</a>
          </nav>
        </div>

        <div className="hero-content">
          <div className="logo-frame">
            <img src="/logo-moroth.png" alt="شعار موروث" className="main-logo" />
          </div>
          <p className="eyebrow">مبادرة ثقافية سعودية</p>
          <h1>موروث... حيث تلتقي حكايات الأمس بإلهام المستقبل</h1>
          <a className="primary-button" href="#story">اكتشف الموروث</a>
        </div>

        <div className="gallery-wrap" aria-label="معرض صور تراثية متحرك">
          <div className="gallery-track">
            {loopedImages.map((image, index) => (
              <figure className="gallery-card" key={`${image.src}-${index}`}>
                <img src={image.src} alt={image.alt} loading={index > 2 ? "lazy" : "eager"} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="story section" id="story">
        <div className="section-heading centered">
          <span>حكاية موروث</span>
          <h2>حكاية موروث لا تُنسى</h2>
          <p>
            نأخذك في رحلة لاكتشاف القصص والعادات والتجارب التي شكلت هوية مجتمعنا وننقلها للأجيال القادمة بأسلوب حديث وتفاعلي.
          </p>
        </div>
      </section>

      <section className="stats section" aria-label="إحصائيات موروث">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-heading">
          <span>مشاريعنا</span>
          <h2>مشاريع موروث</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-number">0{index + 1}</div>
              <h3>{project.title}</h3>
              {project.partner && <p className="partner">{project.partner}</p>}
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>


      <section className="moments section" id="moments">
        <div className="moments-head">
          <div className="section-heading">
            <span>توثيق المشاريع</span>
            <h2>من ذاكرة موروث الحيّة</h2>
            <p>لقطات من برامجنا ولقاءاتنا الثقافية التي توثق أثر المشاريع الثلاثة وتعرض حضور المجتمع والشباب في حفظ الحكايات والهوية.</p>
          </div>
          <a className="ghost-button" href="#contact">شاركنا صورة أو قصة</a>
        </div>
        <div className="moments-grid" aria-label="صور من مشاريع موروث">
          {projectMoments.map((moment, index) => (
            <figure className={`moment-card moment-${index + 1}`} key={moment.src}>
              <img src={moment.src} alt={moment.alt} loading="lazy" />
              <figcaption>{moment.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="coming-soon section">
        <article className="future-card map-card">
          <div>
            <span className="tag">قريباً</span>
            <h2>الخريطة التفاعلية الذكية</h2>
            <p>تجربة رقمية قادمة لاستكشاف المواقع والقصص التراثية على خريطة ذكية تربط المكان بالحكاية.</p>
          </div>
          <div className="map-visual" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
        </article>

        <article className="future-card community-card">
          <div>
            <span className="tag">قريباً</span>
            <h2>مجتمع موروث</h2>
            <p>مساحة مستقبلية للنقاشات ومشاركة القصص والصور التراثية وبناء مجتمع شبابي يحفظ الذاكرة بأسلوب معاصر.</p>
          </div>
          <div className="community-bubbles" aria-hidden="true">
            <span>قصص</span><span>صور</span><span>نقاشات</span>
          </div>
        </article>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-info">
          <span className="section-kicker">تواصل معنا</span>
          <h2>شاركنا حكايتك أو ابدأ معنا مشروعاً ثقافياً</h2>
          <div className="contact-links">
            <a href="tel:+966505120689">0505120689</a>
            <a href="mailto:info.morothksa@gmail.com">info.morothksa@gmail.com</a>
            <a href="https://morothksa.org" target="_blank" rel="noreferrer">morothksa.org</a>
          </div>
        </div>
        <ContactForm />
      </section>

      <footer className="footer">
        <p>جميع الحقوق محفوظة © موروث</p>
        <div className="socials">
          {socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          ))}
        </div>
      </footer>
    </main>
  );
}
