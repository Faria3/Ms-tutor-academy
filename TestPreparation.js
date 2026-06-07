import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookDemoForm from "./BookDemoForm";
import "./TestPreparation.css";

const exams = [
  {
    id: "mdcat",
    tag: "Medical",
    title: "MDCAT",
    full: "Medical & Dental College Admission Test",
    desc: "Pakistan's most competitive medical entrance exam conducted by PMC. Tests Biology, Chemistry, Physics, English and Logical Reasoning.",
    subjects: ["Biology", "Chemistry", "Physics", "English", "Logical Reasoning"],
    duration: "3.5 Hours",
    marks: "200 MCQs",
    passing: "65%+",
    color: "#E11D48",
    bg: "#FFF1F2",
    border: "#FECDD3",
  },
  {
    id: "ecat",
    tag: "Engineering",
    title: "ECAT",
    full: "Engineering College Admission Test",
    desc: "Entry test for engineering universities across Punjab. Covers Mathematics, Physics, Chemistry and English thoroughly.",
    subjects: ["Mathematics", "Physics", "Chemistry", "English"],
    duration: "3 Hours",
    marks: "100 MCQs",
    passing: "60%+",
    color: "#0284C7",
    bg: "#F0F9FF",
    border: "#BAE6FD",
  },
  {
    id: "nust",
    tag: "University",
    title: "NUST NET",
    full: "NUST Entry Test",
    desc: "Highly competitive entry test for NUST. One of the toughest engineering entry tests in Pakistan requiring deep conceptual understanding.",
    subjects: ["Mathematics", "Physics", "Chemistry", "English", "Intelligence"],
    duration: "3 Hours",
    marks: "200 Questions",
    passing: "70%+",
    color: "#7C3AED",
    bg: "#F5F3FF",
    border: "#DDD6FE",
  },
  {
    id: "sat",
    tag: "International",
    title: "SAT / SAT II",
    full: "Scholastic Assessment Test",
    desc: "International college admission test accepted by US and global universities. Covers Evidence-Based Reading, Writing and Mathematics.",
    subjects: ["Reading", "Writing & Language", "Math", "Essay (Optional)"],
    duration: "3–4 Hours",
    marks: "1600 Score",
    passing: "1200+",
    color: "#059669",
    bg: "#F0FDF4",
    border: "#BBF7D0",
  },
  {
    id: "ielts",
    tag: "Language",
    title: "IELTS",
    full: "International English Language Testing System",
    desc: "World's most popular English proficiency test for study, work and migration. Required by universities in UK, Australia, Canada and more.",
    subjects: ["Listening", "Reading", "Writing", "Speaking"],
    duration: "2 hrs 45 min",
    marks: "Band 0–9",
    passing: "Band 6.5+",
    color: "#D97706",
    bg: "#FFFBEB",
    border: "#FDE68A",
  },
  {
    id: "oalevel",
    tag: "Cambridge",
    title: "O / A Levels",
    full: "Cambridge International Examinations",
    desc: "International qualification recognized worldwide. Rigorous subject-based learning with continuous assessment and final board exams.",
    subjects: ["All subjects available", "Science", "Commerce", "Arts", "Languages"],
    duration: "Varies per paper",
    marks: "A* to U grades",
    passing: "C or above",
    color: "#6366F1",
    bg: "#EEEEFF",
    border: "#C7C8F9",
  },
  {
    id: "matric",
    tag: "Board",
    title: "Matric / FSc",
    full: "Secondary & Higher Secondary Certificate",
    desc: "Pakistan's national board exams. We help students from Class 9 to 12 score distinctions in all science and arts subjects.",
    subjects: ["Physics", "Chemistry", "Biology", "Mathematics", "English", "Urdu"],
    duration: "Board Schedule",
    marks: "1100 Total",
    passing: "60%+ for merit",
    color: "#0F766E",
    bg: "#F0FDFA",
    border: "#99F6E4",
  },
  {
    id: "css",
    tag: "Islamic",
    title: "Quranic",
    full: "Deen / Islam",
    desc: "Quranic courses are designed to help learners connect with the Holy Quran by focusing on its reading, recitation, understanding, and memorization. These courses are essential for Muslims seeking to fulfill their religious obligations. ",
    subjects: ["Tajweed", "Meanings", "Obligations", "Islamic Studies", " nazraah"],
    duration: "Multiple Papers",
    marks: "Varies",
    passing: "Informative Based",
    color: "#1D4ED8",
    bg: "#EFF6FF",
    border: "#BFDBFE",
  },
];

const whyUs = [
  { icon: "🎯", title: "Targeted Syllabus",     desc: "We cover only what matters — no wasted time on out-of-syllabus content." },
  { icon: "👨‍🏫", title: "Expert Tutors",          desc: "Tutors who have cracked these exams themselves and know exactly what examiners want." },
  { icon: "📋", title: "Mock Tests",             desc: "Full-length simulated exams under real test conditions to boost confidence." },
  { icon: "📊", title: "Progress Tracking",      desc: "Regular assessments with detailed feedback on weak and strong areas." },
  { icon: "🏠", title: "Home & Online",          desc: "Choose in-home sessions or live online classes — flexible for your schedule." },
  { icon: "⚡", title: "Fast Results",           desc: "Most students see measurable improvement within 4–6 weeks of structured preparation." },
];

const faqs = [
  { q: "How early should I start preparing?",           a: "For MDCAT and ECAT, ideally 6–12 months before the exam. For O/A Levels, start at the beginning of the academic year. For IELTS, 2–3 months of focused preparation is usually enough." },
  { q: "Do you offer one-on-one tutoring?",             a: "Yes. All our sessions are one-on-one or small group (max 3 students) to ensure personalized attention and maximum progress." },
  { q: "Can I prepare for multiple exams at once?",     a: "Yes, many subjects overlap between exams like MDCAT, ECAT and board exams. We create a merged schedule to avoid duplication." },
  { q: "Are online sessions as effective as in-home?",  a: "Absolutely. Our online sessions use interactive whiteboards, screen sharing, and recorded sessions you can revisit anytime." },
  { q: "What if I'm not satisfied with my tutor?",      a: "We offer free tutor replacement within the first two sessions if you feel the match isn't right — no questions asked." },
];

export default function TestPreparation() {
  const navigate  = useNavigate();
  const [selectedExam, setSelectedExam] = useState(null);
  const [open, setOpen] = useState(null);
  const [active, setActive] = useState("all");

  const tags = ["all", "Medical", "Engineering", "University", "International", "Language", "Cambridge", "Board", "Islamic"];
  const filtered = active === "all" ? exams : exams.filter((e) => e.tag === active);

  return (
    <div className="tp-wrap">

      {/* ── HERO ── */}
      <section className="tp-hero">
        <div className="tp-container">
          <span className="tp-eyebrow">Expert Exam Preparation</span>
          <h1 className="tp-hero-title">
            Crack Your Dream Exam<br />with the Right Guidance
          </h1>
          <p className="tp-hero-desc">
            From MDCAT to IELTS, O/A Levels to CSS — our verified tutors help you
            prepare strategically, practice consistently, and perform confidently.
          </p>
          
          <div className="tp-hero-stats">
            <div className="tp-hero-stat"><strong>500+</strong><span>Students Prepared</span></div>
            <div className="tp-hero-stat-div" />
            <div className="tp-hero-stat"><strong>8+</strong><span>Exams Covered</span></div>
            <div className="tp-hero-stat-div" />
            <div className="tp-hero-stat"><strong>92%</strong><span>Success Rate</span></div>
          </div>
        </div>
      </section>

      {/* ── FILTER + EXAMS ── */}
      <section className="tp-exams-section">
        <div className="tp-container">
          <div className="tp-section-head">
            <span className="tp-tag">All Programs</span>
            <h2 className="tp-section-title">Exams We Prepare You For</h2>
            <p className="tp-section-sub">Select a category to filter by exam type</p>
          </div>

          <div className="tp-filters">
            {tags.map((t) => (
              <button
                key={t}
                className={`tp-filter-btn ${active === t ? "active" : ""}`}
                onClick={() => setActive(t)}
              >
                {t === "all" ? "All Exams" : t}
              </button>
            ))}
          </div>

          <div className="tp-exams-grid">
            {filtered.map((exam) => (
              <div className="tp-exam-card" key={exam.id} style={{ "--card-color": exam.color, "--card-bg": exam.bg, "--card-border": exam.border }}>
                <div className="tp-exam-top">
                  <div className="tp-exam-tag" style={{ background: exam.bg, color: exam.color, borderColor: exam.border }}>
                    {exam.tag}
                  </div>
                  <div className="tp-exam-meta">
                    <span>{exam.duration}</span>
                    <span>{exam.marks}</span>
                  </div>
                </div>
                <h3 className="tp-exam-title">{exam.title}</h3>
                <p className="tp-exam-full">{exam.full}</p>
                <p className="tp-exam-desc">{exam.desc}</p>
                <div className="tp-exam-subjects">
                  {exam.subjects.map((s) => (
                    <span key={s} className="tp-subject-pill" style={{ background: exam.bg, color: exam.color, borderColor: exam.border }}>
                      {s}
                    </span>
                  ))}
                </div>
                <div className="tp-exam-footer">
                  <div className="tp-passing">
                    <span className="tp-passing-label">Target score</span>
                    <span className="tp-passing-val" style={{ color: exam.color }}>{exam.passing}</span>
                  </div>
                 <button className="tp-card-btn" style={{ background: exam.color }} onClick={() => setSelectedExam(exam.title)}>
                  Start Prep
                </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="tp-how-section">
        <div className="tp-container">
          <div className="tp-section-head">
            <span className="tp-tag">Simple Process</span>
            <h2 className="tp-section-title">How It Works</h2>
          </div>
          <div className="tp-steps-row">
            {[
              { num: "01", title: "Book a Free Demo",    desc: "Tell us which exam you're preparing for and we match you with the right tutor." },
              { num: "02", title: "Get a Study Plan",    desc: "Your tutor creates a personalized week-by-week preparation roadmap." },
              { num: "03", title: "Regular Sessions",    desc: "Attend structured sessions — at home or online — at your preferred time." },
              { num: "04", title: "Mock Tests & Review", desc: "Take full mock exams, review mistakes, and refine weak areas before the real test." },
            ].map((s, i) => (
              <div className="tp-how-step" key={i}>
                <div className="tp-how-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {i < 3 && <div className="tp-how-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="tp-why-section">
        <div className="tp-container">
          <div className="tp-section-head">
            <span className="tp-tag">Why Choose Us</span>
            <h2 className="tp-section-title">What Makes Our Prep Different</h2>
          </div>
          <div className="tp-why-grid">
            {whyUs.map((w) => (
              <div className="tp-why-card" key={w.title}>
                <div className="tp-why-icon">{w.icon}</div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="tp-faq-section">
        <div className="tp-container">
          <div className="tp-section-head">
            <span className="tp-tag">Common Questions</span>
            <h2 className="tp-section-title">Frequently Asked Questions</h2>
          </div>
          <div className="tp-faq-list">
            {faqs.map((f, i) => (
              <div key={i} className={`tp-faq-item ${open === i ? "open" : ""}`}>
                <button className="tp-faq-q" onClick={() => setOpen(open === i ? null : i)}>
                  <span>{f.q}</span>
                  <span className="tp-faq-icon">{open === i ? "−" : "+"}</span>
                </button>
                {open === i && <p className="tp-faq-a">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="tp-cta-section">
        <div className="tp-container">
          <div className="tp-cta-box">
            <span className="tp-tag" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", borderColor: "rgba(255,255,255,0.3)" }}>
              Get Started Today
            </span>
            <h2>Ready to Start Your Exam Preparation?</h2>
            <p>Book a free demo class today and take the first step towards your goal.</p>
            <div className="tp-cta-btns">
              
              <button className="tp-btn cta-outline" onClick={() => navigate("/find-tutor")}>
                Browse Tutors
              </button>
            </div>
          </div>
        </div>
      </section>
{/* ── BOOK DEMO POPUP ── */}
{selectedExam && (
  <div
    className="tp-overlay"
    onClick={() => setSelectedExam(null)}
  >
    <div
      className="tp-popup"
      onClick={(e) => e.stopPropagation()}
    >
      <button className="tp-close-btn" onClick={() => setSelectedExam(null)}>✕</button>
      <BookDemoForm
        course={selectedExam}
        onClose={() => setSelectedExam(null)}
      />
    </div>
  </div>
)}
    </div>
  );
}