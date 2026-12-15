import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  IconArrowRight,
  IconChartHistogram,
  IconChevronDown,
  IconUpload,
} from '@tabler/icons-react'

const features = [
  { title: 'Score Dashboard', text: 'Compare resume versions side by side with their ATS scores and application status.' },
  { title: 'Project Analysis', text: 'Get clear feedback on project impact, measurable outcomes, and missing role keywords.' },
  { title: 'Application Tracker', text: 'Keep every role, company, stage, and resume version organized in one focused workspace.' },
  { title: 'Profile & Security', text: 'Manage your target roles and account details in a private, easy-to-use profile.' },
]

const workflow = [
  { step: '01 / UPLOAD', title: 'Drop in your latest resume', text: 'Submit your PDF or text resume with the role you are targeting. ResuMatch maps the experience that matters.', tag: 'PDF & TEXT' },
  { step: '02 / REFINE', title: 'Fix high-impact gaps', text: 'See which keywords are missing and learn how to strengthen weak bullets with clear metrics.', tag: '+14 PTS AVG' },
  { step: '03 / TRACK', title: 'Log every application', text: 'Pair each role with the resume version you sent and follow its progress from Applied to Offer.', tag: 'FULL-PAGE LIST' },
]

const faqs = [
  { question: 'How is the resume score calculated?', answer: 'Scores weigh ATS readability, project impact, quantified outcomes, and keyword alignment against your target role.' },
  { question: 'Which file formats can I upload?', answer: 'You can paste resume text or upload a PDF resume, subject to your account configuration.' },
  { question: 'Can I link a resume to each application?', answer: 'Yes. Your analysis history and application tracker help you keep the exact resume version associated with every role.' },
]

export default function HomePage() {
  const navigate = useNavigate()
  const [openFaq, setOpenFaq] = useState(0)
  const startAnalysis = () => navigate('/analysis')

  return (
    <div className="resumatch-landing">
      <header className="landing-header">
        <a className="landing-brand" href="/" aria-label="ResuMatch home">
          <span className="landing-brand-icon"><IconChartHistogram size={21} /></span>
          <span>ResuMatch</span>
        </a>
        <nav className="landing-nav" aria-label="Primary navigation">
          <a href="#features">Features</a>
          <a href="#workflow">Workflow</a>
          <button type="button" onClick={() => navigate('/auth')}>Dashboard</button>
        </nav>
        <div className="landing-nav-actions">
          <button type="button" className="landing-sign-in" onClick={() => navigate('/auth')}>Sign in</button>
          <button type="button" className="landing-primary landing-primary-small" onClick={startAnalysis}>Analyze Resume</button>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <div className="landing-eyebrow"><span /> AI Resume Scoring & Job Tracker</div>
            <h1>Know your resume score before you apply.</h1>
            <p>Upload your resume to get an instant ATS compatibility score, project impact breakdown, and keyword gap check—paired with a focused application tracker.</p>
            <div className="landing-hero-actions">
              <button type="button" className="landing-primary" onClick={startAnalysis}><IconUpload size={19} /> Upload & Analyze Resume</button>
              <button type="button" className="landing-secondary" onClick={() => navigate('/auth')}>Explore Dashboard <IconArrowRight size={17} /></button>
            </div>
            <div className="landing-stats">
              <div><strong>94%</strong><span>ATS parse accuracy</span></div>
              <div><strong>12 sec</strong><span>Full project audit</span></div>
              <div><strong>3.2x</strong><span>Interview callback lift</span></div>
            </div>
          </div>

        </section>

        <div className="landing-marquee" aria-hidden="true">
          <div className="landing-marquee-track">
            {[0, 1].map((copy) => (
              <span key={copy}><b>RESUMATCH ·</b> ATS COMPATIBILITY ENGINE · PROJECT IMPACT SCORING · APPLICATION TRACKER · </span>
            ))}
          </div>
        </div>

        <section className="landing-features" id="features">
          <div className="landing-section-heading">
            <h2>Four focused workspaces built for calm momentum.</h2>
            <p>Score every resume version, inspect project-level feedback, and keep your active pipeline moving.</p>
          </div>
          <div className="landing-feature-paper">
            <span className="landing-paper-clip" aria-hidden="true" />
            <ul className="landing-feature-list">
            {features.map((feature) => (
              <li key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </li>
            ))}
            </ul>
          </div>
        </section>

        <section className="landing-workflow" id="workflow">
          <div className="landing-workflow-copy">
            <div className="landing-eyebrow"><span /> How It Moves</div>
            <h2>From raw draft to interview-ready in three steps.</h2>
            <p>Move from structural parsing to targeted keyword refinement and live application tracking.</p>
            <button type="button" className="landing-primary" onClick={startAnalysis}>Start First Analysis <IconArrowRight size={17} /></button>
          </div>
          <div className="landing-workflow-list">
            <span className="landing-paper-clip" aria-hidden="true" />
            {workflow.map((item) => (
              <article className="landing-workflow-card" key={item.step}>
                <div><strong>{item.step}</strong><span>{item.tag}</span></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-faq">
          <h2>Questions</h2>
          <div className="landing-faq-list">
            {faqs.map((faq, index) => (
              <div className={`landing-faq-item${openFaq === index ? ' is-open' : ''}`} key={faq.question}>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                  <span>{faq.question}</span><IconChevronDown size={20} />
                </button>
                {openFaq === index ? <p>{faq.answer}</p> : null}
              </div>
            ))}
          </div>
        </section>

        <section className="landing-cta">
          <div><h2>Ready to see how your resume scores?</h2><p>Run your first analysis in seconds or jump straight into your application dashboard.</p></div>
          <div><button type="button" className="landing-cta-primary" onClick={startAnalysis}>Analyze a Resume</button><button type="button" className="landing-cta-secondary" onClick={() => navigate('/auth')}>Go to Dashboard</button></div>
        </section>
      </main>

      <footer className="landing-footer">
        <div><span className="landing-footer-dot" /> ResuMatch — Resume Analysis & Application Intelligence</div>
        <nav aria-label="Footer navigation">
          <button type="button" onClick={() => navigate('/auth')}>Dashboard</button>
          <button type="button" onClick={startAnalysis}>Upload</button>
          <button type="button" onClick={() => navigate('/auth')}>Tracker</button>
        </nav>
      </footer>
    </div>
  )
}
