import { useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import heroImg from "../assets/hero.png"; 
 
import TeacherBookDemo from "./TeacherBookDemo";

import API from "../api";
import "./Home.css";
import FindTutor from "./FindTutor";
import BookDemoForm from "./BookDemoForm";

/* ── ANIMATED COUNTER HOOK ── */
function useCounter(target, duration = 1500, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime = null;

    const isDecimal = target.toString().includes(".");
    const num = parseFloat(target);

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      let value = progress * num;

      if (progress === 1) {
        setCount(num); // ✅ exact final number
      } else {
        setCount(
          isDecimal
            ? Number(value.toFixed(1))   // only decimals if needed
            : Math.floor(value)         // integers clean
        );
      }

      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}
/* ── INTERSECTION OBSERVER HOOK ── */
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ── STAT CARD ── */
function StatCard({ num, label, sub }) {
  const [ref, inView] = useInView(0.3);

  const raw = num.toString();

  const numberPart = parseFloat(raw);        // 4.9 or 3500
  const suffix = raw.replace(/[0-9.]/g, ""); // + or ⭐ or Yrs

  const count = useCounter(numberPart, 1800, inView);

  const display = inView
    ? count.toLocaleString() + suffix
    : "0" + suffix;

  return (
    <div className="stat-card" ref={ref}>
      <h2>{display}</h2>
      <h4>{label}</h4>
      <p>{sub}</p>
    </div>
  );
}
/* ── REVEAL WRAPPER ── */
function Reveal({ children, className = "", delay = 0 }) {
  const [ref, inView] = useInView(0.15);
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "revealed" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Home() { 
  const [expandedId, setExpandedId] = useState(null);
  const [showFindTutor, setShowFindTutor] = useState(false);
  const [showModal, setShowModal]         = useState(true);
  const navigate = useNavigate();

  const [courses, setCourses]               = useState([]);
  const [teachers, setTeachers]             = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showScrollTop, setShowScrollTop]   = useState(false);
  const [activeService, setActiveService]   = useState(null); 
  const [selectedTeacher, setSelectedTeacher] = useState(null); 
  const [expandedTeacherId, setExpandedTeacherId] = useState(null);


  useEffect(() => {
    API.get("/courses/featured").then((res) => setCourses(res.data)).catch(() => {});
    API.get("/teachers/featured").then((res) => setTeachers(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    { icon: "🏠", title: "Home Tutoring",     desc: "Connect with expert home tutors near you for personalized learning in all grades." },
    { icon: "💻", title: "Online Tutoring",   desc: "Learn from top teachers across Pakistan via interactive virtual sessions."         },
    { icon: "📖", title: "Quranic Tutoring",  desc: "Learn Quran with Tajweed and proper pronunciation from qualified Islamic teachers." },
    { icon: "📝", title: "Homework Help",     desc: "Daily homework help and doubt solving from expert tutors to boost confidence." },
    { icon: "👩‍🏫", title: "Female Tutors",    desc: "Available for students who prefer female tutors for both online and home sessions." },
    { icon: "🎯", title: "Exam Preparation",  desc: "Specialized tuition for board exams, O/A Levels, MDCAT, ECAT & more." },
    { icon: "💡", title: "Skill Development", desc: "Industry experts for digital Marketing ,coding, languages, mental math and more." },
    { icon: "🌐", title: "O/A Level Tutors",  desc: "Subject specialists for Cambridge, Edexcel and other international boards." },
  ];

  return (
    <div className="home">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="container hero-flex">
          <div className="hero-text">
            <span className="hero-eyebrow">Pakistan's Trusted Tutoring Platform</span>
            <h1 className="hero-title">
              Find the Perfect Tutor<br />for Your Success 🎯
            </h1>
            <p className="hero-description">
              Learn from <span className="highlight">verified and experienced tutors</span> across
              Pakistan — available for both <span className="highlight">online</span> and{" "}
              <span className="highlight">home tutoring</span>.
            </p>
            <div className="hero-buttons">
              <button className="btn primary ripple" onClick={() => navigate("/courses")}>
                Book Free Demo Class
              </button>
              <button className="btn outline" onClick={() => navigate("/courses")}>
                Explore Courses
              </button>
            </div>
            <div className="hero-trust">
              <span className="trust-pill">⭐ 4.9 Rating</span>
              <span className="trust-pill">5,000+ Students</span>
              <span className="trust-pill">Verified Tutors</span>
            </div>
          </div>
          <div className="hero-image">
            <img src={heroImg} alt="Hero" />
          </div>
        </div>
        <div className="hero-scroll-hint" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}>
          <span>↓</span>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <StatCard num="3500+" label="Active Tutors"   sub="Helping students learn smarter" />
            <StatCard num="12000+" label="Students Served" sub="Across Pakistan" />
            <StatCard num="4.9⭐" label="Average Rating"  sub="Highly rated by parents" />
            <StatCard num="9+ Yrs" label="Experience"      sub="Building trust in education" />
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="about glass-section">
        <div className="container">
          <div className="glass-card">
            <Reveal>
              <div className="about-header">
                <h2 className="section-title">About Us</h2>
                <p className="about-intro">
                  We help students learn smarter, not harder — connecting them with the right tutors.
                  From academic excellence to skill development, our platform ensures quality education
                  through verified experts, anytime, anywhere.
                </p>
              </div>
            </Reveal>
            <div className="glass-features">
              {[
                { icon: "📚", title: "All Subjects Covered", desc: "From school to advanced skills like coding & languages." },
                { icon: "👨‍🏫", title: "Verified Tutors",      desc: "Certified and experienced professionals only." },
                { icon: "🏠", title: "Flexible Learning",    desc: "Online or home tutoring — your choice." },
                { icon: "⚡", title: "Quick Matching",       desc: "Find your tutor within 24 hours." },
              ].map((f, i) => (
                <Reveal key={f.title} delay={i * 80}>
                  <div className="glass-item">
                    <span>{f.icon}</span>
                    <div><h3>{f.title}</h3><p>{f.desc}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── COURSES ── */}
      <section className="courses-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="section-tag">What we teach</span>
              <h2 className="section-title">Our Popular Courses</h2>
            </div>
          </Reveal>
          <div className="cards-grid">
            {courses.map((course, i) => (
              <Reveal key={course.id} delay={i * 80}>
                <div className="course-card">
                  <div className="course-img-wrap">
                    <img
                      src={course.image ? `http://localhost:5000${course.image}` : "/default-course.jpg"}
                      alt={course.title}
                    />
                    <div className="course-img-overlay">
                      <button className="quick-book-btn" onClick={() => { setSelectedCourse(course); setShowModal(false); }}>
                        Quick Book →
                      </button>
                    </div>
                  </div>
                  <div className="course-body">
                <h3>{course.title}</h3>

                <p className={`cr-desc ${expandedId === course.id ? "expanded" : ""}`}>
                  {course.description}
                </p>

                {course.description?.length > 100 && (
                  <button
                    className="cr-toggle"
                    onClick={() =>
                      setExpandedId(expandedId === course.id ? null : course.id)
                    }
                  >
                    {expandedId === course.id ? "Show less ↑" : "Read more ↓"}
                  </button>
                )}

              <button
                className="btn primary"
                onClick={() => {
                  setSelectedCourse(course);
                  setShowModal(false);
                }}
              > 
              Book Demo
              </button>
            </div>
              
                </div>
              </Reveal>
            ))}
          </div>
          <div className="center">
            <button className="btn outline" onClick={() => navigate("/courses")}>
              Show All Courses
            </button>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="services">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="section-tag">What we offer</span>
              <h2 className="section-title">Our Services 🎯</h2>
              <p className="subtitle">Personalized learning at your doorstep or online.</p>
            </div>
          </Reveal>
          <div className="services-grid">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <div
                  className={`service-card ${activeService === s.title ? "active" : ""}`}
                  onClick={() => { setActiveService(activeService === s.title ? null : s.title); navigate(s.link); }}
                  onMouseEnter={() => setActiveService(s.title)}
                  onMouseLeave={() => setActiveService(null)}
                >
                  <div className="service-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <span className="service-arrow">→</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEACHERS ── */}
      <section className="teachers-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="section-tag">Meet the team</span>
              <h2 className="section-title">Our Best Teachers 👩‍🏫</h2>
            </div>
          </Reveal>
         <div className="cards-grid">
  {teachers.map((teacher, i) => (
    <Reveal key={teacher.id} delay={i * 80}>
      <div className="course-card teacher-card-hover">

        {teacher.image && (
          <div className="course-img-wrap">
            <img
              src={`http://localhost:5000${teacher.image}`}
              alt={teacher.name}
            />
            <div className="course-img-overlay">
              <button
                className="quick-book-btn"
                onClick={() => setSelectedTeacher(teacher)}
              >
                Book Now →
              </button>
            </div>
          </div>
        )}

        <div className="course-body">
          <span className="teacher-subject">{teacher.subject}</span>

          <h3>{teacher.name}</h3>

          {/* ✅ DESCRIPTION WITH TOGGLE */}
          <p className={`cr-desc ${expandedTeacherId === teacher.id ? "expanded" : ""}`}>
            {teacher.description}
          </p>

          {teacher.description?.length > 100 && (
            <button
              className="cr-toggle"
              onClick={() =>
                setExpandedTeacherId(
                  expandedTeacherId === teacher.id ? null : teacher.id
                )
              }
            >
              {expandedTeacherId === teacher.id ? "Show less ↑" : "Read more ↓"}
            </button>
          )}

          <button
            className="btn primary"
            onClick={() => setSelectedTeacher(teacher)}
          >
            Book Demo
          </button>
        </div>

      </div>
    </Reveal>
  ))}
</div>
        </div>
      </section>

      {/* ── BECOME A TUTOR ── */}
      <section className="tutor-section">
        <div className="container">
          <Reveal>
            <div className="tutor-box">
              <div className="tutor-content">
                <span className="section-tag" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", borderColor: "rgba(255,255,255,0.3)" }}>
                  Join us
                </span>
                <h2>Become a Tutor with Tutors Academy 👩‍🏫</h2>
                <p>
                  Turn your knowledge into income by joining one of Pakistan's growing tutoring platforms.
                  Whether you teach from home or online, we help you connect with students actively looking for guidance.
                </p>
                <ul>
                  <li>Flexible teaching — home or online</li>
                  <li>Reach students across Pakistan</li>
                  <li>Set your own schedule</li>
                  <li>Grow your experience and income</li>
                </ul>
                <button className="white-btn" onClick={() => navigate("/register-tutor")}>
                  Register As Tutor
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="contact-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="section-tag">Get in touch</span>
              <h2 className="section-title">Contact Us 📞</h2>
            </div>
          </Reveal>
          <div className="contact-row">
            <a className="contact-pill" href="mailto:jcollege974@gmail.com">📧 jcollege974@gmail.com</a>
            <a className="contact-pill" href="tel:+923704807762">📞 +92 3704807762</a>
          </div>
        </div>
      </section>

      {/* ── BOOK DEMO DRAWER ── */}
      {selectedCourse && (
        <div className="bd-overlay" onClick={() => setSelectedCourse(null)}>
          <div className="bd-drawer" onClick={(e) => e.stopPropagation()}>
            <BookDemoForm course={selectedCourse?.title} onClose={() => setSelectedCourse(null)} />
          </div>
        </div>
      )}
       
       {selectedTeacher && (
  <div className="bd-overlay" onClick={() => setSelectedTeacher(null)}>
    <div className="bd-drawer-wrap" onClick={(e) => e.stopPropagation()}>
      <TeacherBookDemo
        teacher={selectedTeacher}
        onClose={() => setSelectedTeacher(null)}
      />
    </div>
  </div>
)}

      {/* ── FIND TUTOR POPUP ── */}
      {showModal && (
        <div className="popup-overlay" onClick={() => setShowModal(false)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            <FindTutor />
          </div>
        </div>
      )}

      {/* ── SCROLL TO TOP ── */}
      {showScrollTop && (
        <button className="scroll-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          ↑
        </button>
      )}
    </div>
  );
}

export default Home;