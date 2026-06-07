import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TutoringJobs.css";

const roles = [
  {
    id: "home-tutor",
    icon: "🏠",
    title: "Home Tutor",
    type: "Part-time / Full-time",
    location: "On-site",
    pay: " monthly",
    color: "#6366F1",
    bg: "#EEEEFF",
    border: "#C7C8F9",
    desc: "Visit students at their homes and deliver one-on-one personalized sessions. Ideal for educators who enjoy face-to-face teaching and building strong student relationships.",
    duties: [
      "Conduct daily or weekly sessions at student's home",
      "Prepare lesson plans tailored to the student's curriculum",
      "Track student progress and report to parents",
      "Assign and review homework and practice problems",
      "Prepare students for exams and tests",
    ],
    requirements: [
      "Minimum Graduation (Bachelor's degree preferred)",
      "Strong subject knowledge in chosen area",
      "Good communication and patience",
      "Reliable and punctual",
      "Previous tutoring experience preferred",
    ],
    perks: ["Flexible hours", "No commute for student", "Build long-term relationships", "Immediate start"],
  },
  {
    id: "online-tutor",
    icon: "💻",
    title: "Online Tutor",
    type: "Part-time / Freelance",
    location: "Remote",
    pay: "monthly",
    color: "#0284C7",
    bg: "#F0F9FF",
    border: "#BAE6FD",
    desc: "Teach students across Pakistan from the comfort of your home using Zoom, Google Meet or our platform's live session tools. Reach more students without travel.",
    duties: [
      "Conduct live video sessions with students",
      "Share screen, use digital whiteboards for explanation",
      "Send session recordings and notes to students",
      "Give assignments via WhatsApp or email",
      "Monitor online attendance and participation",
    ],
    requirements: [
      "Laptop or PC with stable internet connection",
      "Working camera and microphone",
      "Familiarity with Zoom or Google Meet",
      "Good spoken English or Urdu",
      "Organized and self-motivated",
    ],
    perks: ["Work from home", "Teach multiple students", "Flexible schedule", "Nationwide reach"],
  },
  {
    id: "quran-tutor",
    icon: "📖",
    title: "Quran / Islamic Studies Tutor",
    type: "Part-time",
    location: "Home or Online",
    pay: "monthly",
    color: "#059669",
    bg: "#F0FDF4",
    border: "#BBF7D0",
    desc: "Teach Quran recitation with Tajweed, Islamic Studies, Namaz, and basic Islamic knowledge to children and adults in a respectful and structured manner.",
    duties: [
      "Teach Quran with correct Tajweed rules",
      "Cover basic Islamic knowledge and pillars",
      "Teach Salah, Duas, and Islamic values",
      "Track memorization (Hifz) progress if applicable",
      "Communicate respectfully with parents",
    ],
    requirements: [
      "Strong Quran recitation and Tajweed knowledge",
      "Islamic Studies background preferred",
      "Patience especially with young learners",
      "Good moral character",
      "Hifz (memorization) is a plus",
    ],
    perks: ["Highly respected role", "Flexible timings", "Morning or evening slots", "Home or online available"],
  },
  {
    id: "exam-prep-tutor",
    icon: "🎯",
    title: "Exam Preparation Specialist",
    type: "Full-time / Part-time",
    location: "Home or Online",
    pay: "monthly",
    color: "#E11D48",
    bg: "#FFF1F2",
    border: "#FECDD3",
    desc: "Specialize in preparing students for MDCAT, ECAT, IELTS, SAT, O/A Levels or CSS exams. High demand and high pay for experienced specialists.",
    duties: [
      "Deliver focused exam-oriented sessions",
      "Conduct weekly mock tests and analyze results",
      "Cover past papers and important patterns",
      "Build student confidence and reduce exam anxiety",
      "Track and report student score improvement",
    ],
    requirements: [
      "Proven expertise in the specific exam",
      "Own experience of clearing the exam is a strong plus",
      "Ability to teach exam strategy, not just content",
      "Structured and disciplined teaching approach",
      "Experience teaching entry test students preferred",
    ],
    perks: ["Premium pay rate", "High student demand", "Specialization value", "Fast career growth"],
  },
  {
    id: "female-tutor",
    icon: "👩‍🏫",
    title: "Female Tutor (All Subjects)",
    type: "Part-time / Full-time",
    location: "Home or Online",
    pay: "monthly",
    color: "#D97706",
    bg: "#FFFBEB",
    border: "#FDE68A",
    desc: "Many families specifically request female tutors for their daughters. If you are a qualified female educator, this is a high-demand role across Pakistan.",
    duties: [
      "Teach school or college subjects to female students",
      "Create a safe and encouraging learning environment",
      "Coordinate lesson plans with parents",
      "Conduct sessions at student's home or online",
      "Focus on academic confidence and results",
    ],
    requirements: [
      "Female candidates only",
      "Minimum Graduation in relevant subject",
      "Good subject knowledge",
      "Professional and respectful conduct",
      "Reliable availability on agreed schedule",
    ],
    perks: ["Very high demand", "Preferred by many families", "Safe working environment", "Flexible hours"],
  },
  {
    id: "skill-tutor",
    icon: "💡",
    title: "Skill Development Tutor",
    type: "Freelance / Part-time",
    location: "Online (Primarily)",
    pay: "monthly",
    color: "#7C3AED",
    bg: "#F5F3FF",
    border: "#DDD6FE",
    desc: "Teach in-demand skills like Coding, Graphic Design, Digital Marketing, English Speaking, or Mental Math to students of all ages seeking career growth.",
    duties: [
      "Design structured skill-based course outlines",
      "Teach practical, hands-on sessions",
      "Assign real-world projects and tasks",
      "Give constructive feedback on student work",
      "Help students build a portfolio or get certified",
    ],
    requirements: [
      "Professional expertise in the skill being taught",
      "Industry experience preferred",
      "Ability to simplify complex concepts",
      "Portfolio or proof of skill",
      "Strong online communication skills",
    ],
    perks: ["Highest pay potential", "Teach marketable skills", "Build your personal brand", "Flexible freelance model"],
  },
];

const benefits = [
  { icon: "💰", title: "Competitive Pay",       desc: "Earn Upto Rs. 50,000+ per month depending on your subject, experience and availability." },
  { icon: "⏰", title: "Flexible Timing",       desc: "Set your own schedule. Teach morning, afternoon or evening — whatever fits your lifestyle." },
  { icon: "📍", title: "Choose Your Location",  desc: "Teach from home online, visit students locally, or do both. You decide where you work." },
  { icon: "📈", title: "Grow Your Career",      desc: "Build your reputation, collect reviews, and grow from part-time to full-time teaching income." },
  { icon: "🤝", title: "Full Platform Support", desc: "We handle student matching, scheduling assistance and payments. You just focus on teaching." },
  { icon: "🏆", title: "Recognition & Rewards", desc: "Top tutors get featured on our platform, receive bonuses and get priority student matches." },
];

const steps = [
  { num: "01", title: "Register as a Tutor",   desc: "Fill out our simple registration form with your qualifications, subjects and availability." },
  { num: "02", title: "Profile Verification",   desc: "Our team reviews your profile and verifies your credentials within 24–48 hours." },
  { num: "03", title: "Get Matched",            desc: "We match you with students who need your exact subject and location preference." },
  { num: "04", title: "Start Teaching & Earn",  desc: "Begin sessions, build your student base and receive your earnings monthly." },
];

const faqs = [
  { q: "Do I need formal teaching experience?",          a: "Not always. Strong subject knowledge, patience and communication skills are often enough. For specialized exams like MDCAT/CSS, prior experience is preferred." },
  { q: "How much can I earn per month?",                 a: "Earnings vary by subject, location and hours. Most part-time tutors earn Rs. 8,000–20,000/month. Full-time or specialist tutors earn Rs. 30,000–50,000+." },
  { q: "Is there a registration fee?",                   a: "No. Registering as a tutor on our platform is completely free. We only succeed when you succeed." },
  { q: "Can I teach multiple subjects?",                 a: "Yes. You can list multiple subjects in your profile and we'll match you with students across all of them." },
  { q: "How do I receive my payments?",                  a: "Payments are made monthly via bank transfer, Easypaisa or JazzCash — whichever you prefer." },
  { q: "What if a student or I need to reschedule?",     a: "We have a simple rescheduling policy. Just give 24 hours notice and sessions can be moved without penalty." },
];

export default function TutoringJobs() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(null);
  const [active, setActive] = useState(null);

  return (
    <div className="tj-wrap">

      {/* ── HERO ── */}
      <section className="tj-hero">
        <div className="tj-container">
          <span className="tj-eyebrow">Now Hiring Tutors Across Pakistan</span>
          <h1 className="tj-hero-title">
            Turn Your Knowledge<br />Into a Rewarding Career
          </h1>
          <p className="tj-hero-desc">
            Join thousands of tutors already earning on our platform. Whether you teach
            at home, online or both — we connect you with the right students and handle everything else.
          </p>
          <div className="tj-hero-btns">
            <button className="tj-btn primary" onClick={() => navigate("/register-tutor")}>
              Apply as a Tutor
            </button>
            <button className="tj-btn outline" onClick={() => navigate("/contact")}>
              Talk to Us First
            </button>
          </div>
          <div className="tj-hero-pills">
            <span className="tj-pill">🏠 Home Tutoring</span>
            <span className="tj-pill">💻 Online Tutoring</span>
            <span className="tj-pill">📖 Quran Teaching</span>
            <span className="tj-pill">🎯 Exam Prep</span>
            <span className="tj-pill">💡 Skill Coaching</span>
          </div>
        </div>
      </section>

      {/* ── QUICK STATS ── */}
      <section className="tj-stats-section">
        <div className="tj-container">
          <div className="tj-stats-row">
            {[
              { num: "3,500+", label: "Active Tutors",       sub: "Already on our platform" },
              { num: "6",      label: "Job Categories",      sub: "Roles available now" },
              { num: "Free",   label: "Registration",        sub: "No fees ever" },
              { num: "24 hrs", label: "Profile Approval",    sub: "Fast verification" },
            ].map((s) => (
              <div className="tj-stat-box" key={s.label}>
                <div className="tj-stat-num">{s.num}</div>
                <div className="tj-stat-label">{s.label}</div>
                <div className="tj-stat-sub">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROLES ── */}
      <section className="tj-roles-section">
        <div className="tj-container">
          <div className="tj-section-head">
            <span className="tj-tag">Open Positions</span>
            <h2 className="tj-section-title">Tutoring Roles & Job Types</h2>
            <p className="tj-section-sub">Click any role to see full details, duties and requirements</p>
          </div>
          <div className="tj-roles-grid">
            {roles.map((role) => (
              <div key={role.id}>
                <div
                  className={`tj-role-card ${active === role.id ? "open" : ""}`}
                  onClick={() => setActive(active === role.id ? null : role.id)}
                  style={{ "--role-color": role.color, "--role-bg": role.bg, "--role-border": role.border }}
                >
                  <div className="tj-role-top">
                    <div className="tj-role-icon-wrap" style={{ background: role.bg }}>
                      <span className="tj-role-icon">{role.icon}</span>
                    </div>
                    <div className="tj-role-info">
                      <h3 className="tj-role-title">{role.title}</h3>
                      <div className="tj-role-meta">
                        <span style={{ background: role.bg, color: role.color, borderColor: role.border }}>{role.type}</span>
                        <span style={{ background: role.bg, color: role.color, borderColor: role.border }}>{role.location}</span>
                      </div>
                    </div>
                    <div className="tj-role-pay">
                      <span className="tj-pay-label">Earnings</span>
                      <span className="tj-pay-val" style={{ color: role.color }}>{role.pay}</span>
                    </div>
                    <div className={`tj-role-arrow ${active === role.id ? "open" : ""}`}>›</div>
                  </div>
                  <p className="tj-role-desc">{role.desc}</p>
                </div>

                {/* EXPANDED DETAILS */}
                {active === role.id && (
                  <div className="tj-role-details" style={{ borderColor: role.border }}>
                    <div className="tj-details-grid">
                      <div>
                        <h4 className="tj-details-heading">Key Duties</h4>
                        <ul className="tj-details-list">
                          {role.duties.map((d) => (
                            <li key={d}><span style={{ color: role.color }}>✓</span> {d}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="tj-details-heading">Requirements</h4>
                        <ul className="tj-details-list">
                          {role.requirements.map((r) => (
                            <li key={r}><span style={{ color: role.color }}>•</span> {r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="tj-perks-row">
                      {role.perks.map((p) => (
                        <span key={p} className="tj-perk-pill" style={{ background: role.bg, color: role.color, borderColor: role.border }}>
                          {p}
                        </span>
                      ))}
                    </div>
                    <button className="tj-apply-btn" style={{ background: role.color }} onClick={() => navigate("/register-tutor")}>
                      Apply for This Role
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="tj-benefits-section">
        <div className="tj-container">
          <div className="tj-section-head">
            <span className="tj-tag">Tutor Benefits</span>
            <h2 className="tj-section-title">Why Teach with Tutors Academy</h2>
          </div>
          <div className="tj-benefits-grid">
            {benefits.map((b) => (
              <div className="tj-benefit-card" key={b.title}>
                <div className="tj-benefit-icon">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW TO APPLY ── */}
      <section className="tj-how-section">
        <div className="tj-container">
          <div className="tj-section-head">
            <span className="tj-tag">Simple Process</span>
            <h2 className="tj-section-title">How to Get Started</h2>
          </div>
          <div className="tj-steps-row">
            {steps.map((s, i) => (
              <div className="tj-step" key={i}>
                <div className="tj-step-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {i < steps.length - 1 && <div className="tj-step-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="tj-faq-section">
        <div className="tj-container">
          <div className="tj-section-head">
            <span className="tj-tag">Questions Answered</span>
            <h2 className="tj-section-title">Frequently Asked Questions</h2>
          </div>
          <div className="tj-faq-list">
            {faqs.map((f, i) => (
              <div key={i} className={`tj-faq-item ${open === i ? "open" : ""}`}>
                <button className="tj-faq-q" onClick={() => setOpen(open === i ? null : i)}>
                  <span>{f.q}</span>
                  <span className="tj-faq-icon">{open === i ? "−" : "+"}</span>
                </button>
                {open === i && <p className="tj-faq-a">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="tj-cta-section">
        <div className="tj-container">
          <div className="tj-cta-box">
            <span className="tj-tag" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", borderColor: "rgba(255,255,255,0.3)" }}>
              Join Our Team
            </span>
            <h2>Ready to Start Teaching and Earning?</h2>
            <p>Register for free today and get matched with your first student within days.</p>
            <div className="tj-cta-btns">
              <button className="tj-btn white" onClick={() => navigate("/register-tutor")}>
                Apply as a Tutor — It's Free
              </button>
              <button className="tj-btn cta-outline" onClick={() => navigate("/contact")}>
                Have Questions? Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}