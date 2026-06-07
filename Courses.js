import React, { useEffect, useState, useRef } from "react";
import API from "../api";
import BookDemoForm from "./BookDemoForm";
import "./Courses.css";

/* ── INTERSECTION OBSERVER ── */
function useInView(threshold = 0.15) {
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

function Reveal({ children, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`cr-reveal ${inView ? "revealed" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const categories = [
  { key: "All",       label: "All Courses", icon: "📚" },
  { key: "Academic",  label: "Academic",    icon: "🎓" },
  { key: "English",   label: "Spoken English", icon: "🗣️" },
  { key: "Arabic",    label: "Arabic",      icon: "📖" },
  { key: "Islamic",   label: "Islamic",     icon: "🕌" },
  { key: "Skills",    label: "Online Skills", icon: "💡" },
  { key: "EntryTest", label: "Entry Test",  icon: "🎯" },
];

function Courses() {
  const [courses, setCourses]           = useState([]);
  const [loading, setLoading]           = useState(true);
  const [expandedId, setExpandedId]     = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [search, setSearch]             = useState("");
  const [hoveredId, setHoveredId]       = useState(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await API.get("/courses");
      setCourses(res.data);
    } catch (err) {
      console.log("Error fetching courses:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchByCategory = async (category) => {
    setLoading(true);
    try {
      const res = await API.get(`/courses/category/${category}`);
      setCourses(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleCategory = (key) => {
    setActiveCategory(key);
    setSearch("");
    key === "All" ? fetchAll() : fetchByCategory(key);
  };

  const filtered = search.trim()
    ? courses.filter((c) =>
        c.title?.toLowerCase().includes(search.toLowerCase()) ||
        c.description?.toLowerCase().includes(search.toLowerCase())
      )
    : courses;

  return (
    <div className="cr-wrap">

      {/* ── HERO ── */}
      <section className="cr-hero">
        <div className="cr-container">
          <span className="cr-eyebrow">Learn from the Best</span>
          <h1 className="cr-hero-title">Explore Our Courses</h1>
          <p className="cr-hero-desc">
            From academics to skills, find the perfect course and book a free demo class today.
          </p>
          {/* SEARCH */}
          <div className="cr-search-wrap">
            <span className="cr-search-icon">🔍</span>
            <input
              className="cr-search"
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="cr-search-clear" onClick={() => setSearch("")}>✕</button>
            )}
          </div>
        </div>
      </section>

      <div className="cr-container">

        {/* ── CATEGORY FILTERS ── */}
        <div className="cr-filters">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`cr-filter-btn ${activeCategory === cat.key ? "active" : ""}`}
              onClick={() => handleCategory(cat.key)}
            >
              <span className="cr-filter-icon">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* ── RESULTS INFO ── */}
        <div className="cr-results-bar">
          <span className="cr-results-count">
            {loading ? "Loading..." : `${filtered.length} course${filtered.length !== 1 ? "s" : ""} found`}
          </span>
          {search && (
            <span className="cr-results-query">for "{search}"</span>
          )}
        </div>

        {/* ── GRID ── */}
        {loading ? (
          <div className="cr-loading">
            {[1,2,3,4,5,6].map((n) => (
              <div className="cr-skeleton" key={n} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="cr-empty">
            <div className="cr-empty-icon">📭</div>
            <h3>No courses found</h3>
            <p>Try a different category or search term.</p>
            <button className="cr-btn primary" onClick={() => { setSearch(""); handleCategory("All"); }}>
              View All Courses
            </button>
          </div>
        ) : (
          <div className="cr-grid">
            {filtered.map((course, i) => (
              <Reveal key={course.id} delay={i * 60}>
                <div
                  className={`cr-card ${hoveredId === course.id ? "hovered" : ""}`}
                  onMouseEnter={() => setHoveredId(course.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* IMAGE */}
                  <div className="cr-img-wrap">
                    <img
                      src={course.image ? `http://localhost:5000${course.image}` : "/default-course.jpg"}
                      alt={course.title}
                      className="cr-img"
                    />
                    <div className="cr-img-overlay">
                      <button
                        className="cr-quick-btn"
                        onClick={() => setSelectedCourse(course.title)}
                      >
                        Book Demo →
                      </button>
                    </div>
                    {course.category && (
                      <span className="cr-category-badge">{course.category}</span>
                    )}
                  </div>

                  {/* BODY */}
                  <div className="cr-body">
                    <h3 className="cr-title">{course.title}</h3>

                    <p className={`cr-desc ${expandedId === course.id ? "expanded" : ""}`}>
                      {course.description}
                    </p>

                    {course.description?.length > 100 && (
                      <button
                        className="cr-toggle"
                        onClick={() => setExpandedId(expandedId === course.id ? null : course.id)}
                      >
                        {expandedId === course.id ? "Show less ↑" : "Read more ↓"}
                      </button>
                    )}

                    <button
                      className="cr-btn primary full"
                      onClick={() => setSelectedCourse(course.title)}
                    >
                      Book Free Demo
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* ── BOOK DEMO POPUP ── */}
      {selectedCourse && (
        <div className="cr-overlay" onClick={() => setSelectedCourse(null)}>
          <div className="cr-popup" onClick={(e) => e.stopPropagation()}>
            <button className="cr-close-btn" onClick={() => setSelectedCourse(null)}>✕</button>
            <BookDemoForm course={selectedCourse} onClose={() => setSelectedCourse(null)} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Courses;