/* =====================================================================
   SITE CONTENT — edit this file to update the portfolio.
   No build step needed: save, refresh the browser.
   ===================================================================== */

window.SITE = {

  /* ---------- Newsletter (Substack) ----------
     substackUrl: your publication's address, e.g. "https://osarogoody.substack.com"
       (or your custom domain if you set one up in Substack).
     When a visitor subscribes, Substack's own subscribe page opens in a new
     tab with their email already filled in; they confirm with one click and
     Substack sends the welcome email. The "Archive" link points to your
     Substack archive automatically.
     Leave substackUrl empty and the form emails the signup to you instead. */
  newsletter: {
    name: "Universal Osas goody",   // keep in step with your publication's name on Substack
    substackUrl: "https://universalosasgoody.substack.com",
    fallbackEmail: "universalosasgoody@gmail.com",
    // "Recent issues" fills itself with your newest Substack posts: the newest
    // is always no. 01. New posts show up within about 5 minutes.
    // Set autoIssues: false to use the list below instead.
    autoIssues: true,
    maxIssues: 5,
    // Used only if autoIssues is false, or if Substack can't be reached.
    // Example: { no: "01", date: "4 Dec 2026", title: "Post title", href: "https://universalosasgoody.substack.com/p/..." }
    issues: []
  },

  /* ---------- Favourite Bible verses ----------
     Shown in the "Verses I live by" section; they rotate automatically.
     Add, remove or reorder freely. Verses are labelled NIV unless you
     add a version, e.g. version: "KJV".                                 */
  verses: [
    {
      ref: "Isaiah 6:8",
      text: "Then I heard the voice of the Lord saying, “Whom shall I send? And who will go for us?” And I said, “Here am I. Send me!”"
    },
    {
      ref: "Genesis 1:26",
      text: "Then God said, “Let us make mankind in our image, in our likeness, so that they may rule over the fish in the sea and the birds in the sky, over the livestock and all the wild animals, and over all the creatures that move along the ground.”"
    },
    {
      ref: "Habakkuk 3:2",
      text: "LORD, I have heard of your fame; I stand in awe of your deeds, LORD. Repeat them in our day, in our time make them known; in wrath remember mercy."
    },
    {
      ref: "Isaiah 41:17-18",
      version: "KJV",
      text: "When the poor and needy seek water, and there is none, and their tongue faileth for thirst, I the LORD will hear them, I the God of Israel will not forsake them. I will open rivers in high places, and fountains in the midst of the valleys: I will make the wilderness a pool of water, and the dry land springs of water."
    },
    {
      ref: "Psalm 27:3-4",
      version: "KJV",
      text: "Though an host should encamp against me, my heart shall not fear: though war should rise against me, in this will I be confident. One thing have I desired of the LORD, that will I seek after; that I may dwell in the house of the LORD all the days of my life, to behold the beauty of the LORD, and to enquire in his temple."
    }
  ],

  /* ---------- Projects ----------
     To add a website you built:
       1. Put the screenshot in  assets/images/projects/
       2. Copy one block below and change the fields.
     category: "web" | "mobile" | "ui"   (drives the filter buttons)
     fit: "contain" for device mockups with transparent backgrounds,
          "cover" for flat full-bleed screenshots.
     live / code: optional links, leave "" to hide the button.
     frame: "browser" shows desktop screenshots inside a browser window
            (url is the address shown in its bar).
     frame: "phone" is for mobile apps: the card shows up to three phones
            from the mobile list.
     gallery: extra screenshots, browsable in the project's pop-up.
     mobile: optional phone screenshots (portrait). Adds a phone on the card
            and a Desktop / Mobile switch in the pop-up.                  */
  projects: [
    {
      title: "PGCC Institute",
      year: "2026",
      category: "web",
      role: "Full-stack · Design, build & deploy",
      summary: "Learning platform for Pachels Global Computer Centre: public site, admissions, and separate Student, Instructor and Admin portals with video and PDF lessons, assignments, grading, timed CBT exams, auto-issued certificates and a built-in AI tutor.",
      stack: ["Full-stack", "Role-based auth", "AI tutor", "CBT exams", "Deployed on Render"],
      image: "assets/images/projects/pgcc-home.jpg",
      frame: "browser",
      url: "pgcc-frontend.onrender.com",
      gallery: [
        { src: "assets/images/projects/pgcc-home.jpg",     caption: "Home: why PGCC Institute",      url: "pgcc-frontend.onrender.com" },
        { src: "assets/images/projects/pgcc-login.jpg",    caption: "Role-based login: Student, Instructor, Admin", url: "pgcc-frontend.onrender.com/login.html" },
        { src: "assets/images/projects/pgcc-ai-tutor.jpg", caption: "AI Tutor public demo",          url: "pgcc-frontend.onrender.com/ai-assistant.html" },
        { src: "assets/images/projects/pgcc-courses.jpg",  caption: "Course flow: lessons to certificate", url: "pgcc-frontend.onrender.com/courses.html" },
        { src: "assets/images/projects/pgcc-about.jpg",    caption: "Faculty profiles with ratings", url: "pgcc-frontend.onrender.com/about.html" },
        { src: "assets/images/projects/pgcc-contact.jpg",  caption: "Contact page and enquiry form",  url: "pgcc-frontend.onrender.com/contact.html" }
      ],
      // Phone screenshots: shown in a phone frame on the card and under "Mobile" in the pop-up
      mobile: [
        { src: "assets/images/projects/pgcc-m-home.jpg",     caption: "Home on mobile: key numbers at a glance" },
        { src: "assets/images/projects/pgcc-m-login.jpg",    caption: "One login for Student, Instructor and Admin" },
        { src: "assets/images/projects/pgcc-m-ai-tutor.jpg", caption: "AI Tutor chat, built for small screens" },
        { src: "assets/images/projects/pgcc-m-tutor.jpg",    caption: "Instructor dashboard with one-tap attendance" },
        { src: "assets/images/projects/pgcc-m-courses.jpg",  caption: "Admin: manage online and physical courses" },
        { src: "assets/images/projects/pgcc-m-admin.jpg",    caption: "Admin portal menu: students, tutors, admissions" }
      ],
      tone: "#123524",
      live: "https://pgcc-frontend.onrender.com/index.html",
      code: ""
    },
    {
      title: "Universal Tech Studio",
      year: "2026",
      category: "web",
      role: "Design & front-end · Studio website",
      summary: "Multi-page site for a software, AI and design studio. Case-study cards for product concepts (the Velocity business dashboard and the Learnwell school portal), expandable service lists, detail pages for software, AI automation and branding, and a dedicated \"For schools\" offer covering school websites, portals and mobile apps.",
      stack: ["HTML", "CSS", "JavaScript", "Responsive UI", "Motion design", "Render"],
      image: "assets/images/projects/unitech-work.jpg",
      frame: "browser",
      url: "unitech-com.onrender.com",
      gallery: [
        { src: "assets/images/projects/unitech-work.jpg",              caption: "Our work: Velocity and Learnwell concepts",   url: "unitech-com.onrender.com/work.html" },
        { src: "assets/images/projects/unitech-schools.jpg",           caption: "For schools: \"Your school. Connected.\"",     url: "unitech-com.onrender.com/schools.html" },
        { src: "assets/images/projects/unitech-home.jpg",              caption: "Home: the studio's point of view",            url: "unitech-com.onrender.com" },
        { src: "assets/images/projects/unitech-services-overview.jpg", caption: "What we do: expandable service list",         url: "unitech-com.onrender.com" },
        { src: "assets/images/projects/unitech-software.jpg",          caption: "Services: software development",              url: "unitech-com.onrender.com/services.html" },
        { src: "assets/images/projects/unitech-branding.jpg",          caption: "Services: branding and graphic design",       url: "unitech-com.onrender.com/services.html" },
        { src: "assets/images/projects/unitech-schools-offer.jpg",     caption: "School website, portal and mobile app plans", url: "unitech-com.onrender.com/schools.html" }
      ],
      tone: "#2b2438",
      live: "https://unitech-com.onrender.com/",
      code: "https://github.com/universalosas/unitech.com"
    },
    {
      title: "Acing",
      year: "2026",
      category: "mobile",
      role: "Mobile app · Exam preparation",
      summary: "Exam-prep app for students preparing for JAMB, WAEC and NECO. A short onboarding asks which exam you're writing and your subjects, then shapes a personalised study plan. Students learn from notes and video lessons, practise at their own pace, sit timed CBT mocks and keep up with exam news, and can switch exams anytime from Home.",
      stack: ["Mobile app", "JAMB", "WAEC", "NECO", "CBT mock exams", "Personalised study plans"],
      image: "assets/images/projects/acing-home.jpg",
      frame: "phone",
      // Phone screens, 540 × 975. The first three show on the card.
      mobile: [
        { src: "assets/images/projects/acing-home.jpg",          caption: "Home: switch between JAMB, WAEC and NECO" },
        { src: "assets/images/projects/acing-lesson.jpg",        caption: "Lessons with notes, diagrams and video" },
        { src: "assets/images/projects/acing-practice.jpg",      caption: "Practice: pick a subject and how many questions" },
        { src: "assets/images/projects/acing-exam.jpg",          caption: "Onboarding: choose JAMB, WAEC or NECO" },
        { src: "assets/images/projects/acing-subjects-waec.jpg", caption: "Choose your WAEC subjects" },
        { src: "assets/images/projects/acing-subjects.jpg",      caption: "Your subjects and their topics" },
        { src: "assets/images/projects/acing-mock.jpg",          caption: "Full two-hour JAMB CBT mock or a custom one" },
        { src: "assets/images/projects/acing-feed.jpg",          caption: "Daily feed of exam news and tips" },
        { src: "assets/images/projects/acing-news.jpg",          caption: "Published news for your exam" },
        { src: "assets/images/projects/acing-profile.jpg",       caption: "Profile and study preferences" }
      ],
      tone: "#13285e",
      live: "",
      code: ""
    }
  ],

  /* ---------- Experience ---------- */
  experience: [
    {
      years: "2023 — 2026",
      org: "UniTech Studio",
      role: "Lead Programmer & Community President",
      points: [
        "Led the programming team across studio builds, from architecture decisions to final code review.",
        "Mentored developers on JavaScript fundamentals and debugging; reviewed and merged their work.",
        "Wrote onboarding docs and shaped the studio's long-term technical roadmap."
      ]
    },
    {
      years: "2024 — 2026",
      org: "Pachels Computer Centre",
      role: "Software & Graphic Designer · Computer Supervisor",
      points: [
        "Built and maintained internal software tools used day-to-day by the centre.",
        "Supervised lab operations, hardware and software across all machines.",
        "Trained learners in practical computing and produced the centre's design materials."
      ]
    }
  ],

  /* ---------- Links ---------- */
  links: {
    email: "universalosasgoody@gmail.com",
    resume: "https://drive.google.com/file/d/1D4IeIuf55kQv3ayTB8Si_qUu9UMHr5Je/view?usp=drive_link",
    socials: [
      { label: "GitHub",    icon: "bi-github",    href: "https://github.com/universalosas" },
      { label: "Substack",  icon: "bi-substack",  href: "https://substack.com/@universalosasgoody" },
      { label: "X",         icon: "bi-twitter-x", href: "https://x.com/Osarogoody" },
      { label: "Instagram", icon: "bi-instagram", href: "https://www.instagram.com/osaro_goody" },
      { label: "Facebook",  icon: "bi-facebook",  href: "https://www.facebook.com/osarogoody1" },
      { label: "WhatsApp",  icon: "bi-whatsapp",  href: "https://wa.me/2348116396164" }
    ]
  }
};
