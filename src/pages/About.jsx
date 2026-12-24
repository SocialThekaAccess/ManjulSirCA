import './About.css'

const details = [
  ['Qualifications', ['Fellow Chartered Accountant (FCA), ICAI', 'Working Partner at M S Chambyal & Associates', 'Practicing since September 2018']],
  ['Areas of practice', ['Income Tax and GST', 'Audit and assurance', 'Company, LLP and ROC compliance']],
  ['How I work', ['A clear document checklist first', 'Status updates after every filing', 'Notices and representations handled personally']],
]

const journey = [
  ['September 2018', 'Qualified as a Chartered Accountant'],
  ['5th September 2018', 'Started independent practice'],
  ['Today', 'Supporting clients with tax, GST and audit work as FCA'],
]

function About() {
  return (
    <div className="about">
      <section className="about-intro">
        <img
          className="about-photo"
          src="/manjul.jpg"
          alt="FCA Manjul Nagar"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/man.svg' }}
        />
        <div>
          <h1>Hello, I'm FCA Manjul Nagar.</h1>
          <p className="about-lead">
            I am a Working Partner at M S Chambyal & Associates and a practising Fellow Chartered Accountant, 
            working with individuals, businesses and startups on tax, audit and compliance since September 2018.
          </p>
          <p>
            Most people do not want to become tax experts. They want to know
            what is due, what to send and where their filing stands. My job is
            to answer those questions in plain language.
          </p>
          <p>
            My approach is simple: keep the accounts clean, stay ahead of
            deadlines and explain each step before we take it.
          </p>
          <p className="about-sign">
            <strong>Manjul Nagar, FCA</strong>
            <span>Working Partner, M S Chambyal & Associates</span>
          </p>
          <a className="about-btn" href="mailto:manjul.10.nagar@gmail.com">Write to me</a>
        </div>
      </section>

      <section className="about-details">
        {details.map(([title, items]) => (
          <div key={title}>
            <h2>{title}</h2>
            <ul>
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <section className="about-journey">
        <h2>My journey</h2>
        <ol>
          {journey.map(([year, text]) => (
            <li key={text}>
              <strong>{year}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}

export default About
