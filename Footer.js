 import "./Footer.css";

function Footer({ openTutorForm }) {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* COLUMN 1 */}
        <div className="footer-col">
          <h3>🎓 Academy</h3>

          <p>
            We connect students with expert tutors for online and physical learning.
          </p>

          <p>📞 +92 3704807762</p>
          <p>📧 jcollege974@gmail.com</p>
        </div>

        {/* COLUMN 2 */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/courses">Courses</a>
          <a href="/teachers">Teachers</a>
          <a href="/find-tutor">Find Tutor</a>
        </div>

        {/* COLUMN 3 */}
        <div className="footer-col">
          <h4>Services</h4>
        <a href="#" onClick={(e) => { e.preventDefault(); openTutorForm(); }}>
  Online Tutoring
</a>

<a href="#" onClick={(e) => { e.preventDefault(); openTutorForm(); }}>
  Home Tutoring
</a>

<a href="#" onClick={(e) => { e.preventDefault(); openTutorForm(); }}>
  Female Tutors
</a>
        </div>

        {/* COLUMN 4 */}
        <div className="footer-col">
          <h4>Important Links</h4>

          <div className="socials">
            <a href="#">Youtube</a>
            <a href="#">LinkedIn</a>
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Tiktok</a>
            <a href="#">WhatsApp Channel</a>
            <a href="#">WhatsApp Group</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Online Academy | All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;
