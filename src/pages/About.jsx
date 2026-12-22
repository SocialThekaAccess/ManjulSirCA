import heroImg from '../assets/hero.png'

function About() {
  return (
    <>
      <section id="about-intro">
        <img src={heroImg} className="hero-photo" alt="CA Manjul Nagar" />
        <div className="about-text">
          <h1>About CA Manjul Nagar</h1>
          <p>
            CA Manjul Nagar ek practising Chartered Accountant hain jo
            individuals, businesses aur startups ko direct aur indirect tax,
            audit aur compliance matters mein guide karte hain.
          </p>
          <p>
            Unka approach simple hai: accounts saaf rakho, deadlines miss mat
            karo, aur client ko har step plain language mein samjhao.
          </p>
        </div>
      </section>

      <section id="about-details">
        <div className="cards">
          <div className="card">
            <h2>Qualifications</h2>
            <ul className="plain-list">
              <li>Chartered Accountant (ICAI)</li>
              <li>B.Com — [University]</li>
              <li>Certifications — [Course names]</li>
            </ul>
          </div>
          <div className="card">
            <h2>Experience</h2>
            <ul className="plain-list">
              <li>[X]+ saal practice experience</li>
              <li>Income Tax, GST, Audit &amp; Assurance</li>
              <li>Company / LLP incorporation aur ROC compliance</li>
            </ul>
          </div>
          <div className="card">
            <h2>How I Work</h2>
            <ul className="plain-list">
              <li>Documents ka clear checklist pehle</li>
              <li>Regular status updates har filing ke baad</li>
              <li>Notices aur representations personally handled</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="timeline">
        <h2>Journey</h2>
        <ol className="timeline">
          <li>
            <strong>[Year]</strong> — CA qualification complete ki
          </li>
          <li>
            <strong>[Year]</strong> — Independent practice shuru ki
          </li>
          <li>
            <strong>Aaj</strong> — Tax, GST aur audit clients ko full-service
            support de rahe hain
          </li>
        </ol>
      </section>
    </>
  )
}

export default About
