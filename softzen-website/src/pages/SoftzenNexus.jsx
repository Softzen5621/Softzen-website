import { useEffect, useState } from "react";
import {
  ArrowRight, Play, ShieldCheck, Smartphone, Globe2, Video, BookOpen,
  ClipboardCheck, CreditCard, BarChart3, Users, Layers3, GraduationCap,
  Building2, MonitorPlay, Store, CheckCircle2, ChevronDown, Menu, X,
  Bell, LockKeyhole, Sparkles, FileText, MessageCircle, Zap, LayoutDashboard,
  Radio, CloudUpload, Palette, ShoppingBag, BadgeCheck
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/softzenNexus.css";

const featureGroups = [
  {
    id: "brand", number: "01", label: "YOUR BRAND, YOUR PLATFORM",
    title: "Your learning business deserves its own digital identity.",
    text: "Bring your website, learning storefront and learner experience under your organisation’s brand. Create a consistent destination for discovery, enrolment and learning.",
    points: ["Organisation-branded website experience", "Customisable pages and product catalogue", "Dedicated learner-facing experience", "A connected web and mobile journey"],
    icon: Palette, visual: "brand"
  },
  {
    id: "courses", number: "02", label: "COURSES & COMMERCE",
    title: "Turn knowledge into structured learning products.",
    text: "Organise courses, batches and learning resources. Present programmes clearly, define access validity and connect enrolment with your course catalogue.",
    points: ["Course and batch organisation", "Recorded lessons and learning resources", "Course validity and access controls", "Product catalogue and coupon workflows"],
    icon: BookOpen, visual: "courses"
  },
  {
    id: "video", number: "03", label: "VIDEO LEARNING",
    title: "A focused space for every lesson.",
    text: "Deliver recorded learning through an organised video experience, with platform controls designed around access, learner convenience and content protection.",
    points: ["Structured video libraries", "Learner-specific course access", "Watermark and content-protection direction", "Learning continuity across devices"],
    icon: Video, visual: "video"
  },
  {
    id: "live", number: "04", label: "LIVE LEARNING",
    title: "Bring educators and learners into the same room.",
    text: "Support instructor-led learning alongside self-paced courses. Build a learning journey that can combine scheduled sessions, recorded material and learner resources.",
    points: ["Live session workflows", "Course-linked learning journeys", "Learner announcements and updates", "Live and recorded learning in one experience"],
    icon: Radio, visual: "live"
  },
  {
    id: "assessments", number: "05", label: "ASSESSMENTS & PROGRESS",
    title: "Make learner progress easier to understand.",
    text: "Bring tests, examinations, results and learning activity into a connected academic workflow for administrators, educators and learners.",
    points: ["Online tests and examinations", "Marks, results and performance views", "Assignments and learning resources", "Learner activity insights"],
    icon: ClipboardCheck, visual: "tests"
  },
  {
    id: "operations", number: "06", label: "ORGANISATION OPERATIONS",
    title: "One workspace for the people running learning.",
    text: "Give each organisation a dedicated administrative workspace to coordinate learners, educators, classes, fees and day-to-day learning operations.",
    points: ["Organisation-specific admin workspace", "Student and teacher management", "Classes, sections and subject assignment", "Attendance and fee workflows"],
    icon: LayoutDashboard, visual: "operations"
  }
];

const audiences = [
  { icon: GraduationCap, title: "Educators & teachers", text: "Take your teaching beyond the classroom with your own courses, learning resources and student community." },
  { icon: Building2, title: "Coaches & mentors", text: "Package your expertise into structured programmes, cohorts and premium learning experiences." },
  { icon: MonitorPlay, title: "Course creators", text: "Build a branded destination for video courses, digital products and your growing learner audience." },
  { icon: Store, title: "Education entrepreneurs", text: "Launch and grow an online education business with connected course, commerce and learner workflows." },
  { icon: Sparkles, title: "Solopreneurs", text: "Start lean, own your learning brand and bring your knowledge, audience and offers together." },
  { icon: Building2, title: "Schools & institutes", text: "Coordinate academic administration, faculty, students and digital learning in one workspace." }
];

const platformPillars = [
  { icon: Globe2, title: "Branded website", text: "A digital home for your institution, courses and enquiries." },
  { icon: Smartphone, title: "Learner app experience", text: "A mobile-first destination for learners to access their learning." },
  { icon: ShieldCheck, title: "Role-based access", text: "Separate experiences for platform, organisation, educator and learner roles." },
  { icon: CreditCard, title: "Payments & access", text: "Connect payment workflows with course enrolment and validity." },
  { icon: Bell, title: "Learner engagement", text: "Keep learners informed with important updates and announcements." },
  { icon: BarChart3, title: "Learning insights", text: "Review learning activity and operational information in one place." }
];

function NexusPreview({ type }) {
  const previews = {
    brand: <div className="nx-preview-site"><div className="nx-preview-site-nav"><b>YOUR ACADEMY</b><span>Courses　 About　 Contact</span><i>Explore courses ↗</i></div><div className="nx-preview-site-hero"><small>LEARN WITHOUT LIMITS</small><b>Build your<br/><em>next chapter.</em></b><span>Discover courses designed around your goals.</span><i>Explore programmes <ArrowRight size={12}/></i></div><div className="nx-preview-site-cards"><span>Featured courses</span><div><b>01</b><b>02</b><b>03</b></div></div></div>,
    courses: <div className="nx-preview-admin"><div className="nx-preview-admin-head"><span>COURSE STUDIO</span><b>+ New course</b></div><h4>Your learning catalogue</h4><p>Organise and publish your programmes.</p><div className="nx-course-row"><i>01</i><span><b>Complete Mathematics</b><small>Course · 24 lessons</small></span><em>Published</em></div><div className="nx-course-row"><i>02</i><span><b>Foundation Science</b><small>Batch · 12 modules</small></span><em>Draft</em></div><div className="nx-course-row"><i>03</i><span><b>Exam Preparation</b><small>Test series · 18 tests</small></span><em>Published</em></div></div>,
    video: <div className="nx-preview-video"><div className="nx-video-screen"><span><Play size={22} fill="currentColor"/></span><small>SOFTZEN NEXUS · VIDEO LEARNING</small><b>Continue your<br/>learning journey</b><i><span/></i><small>Lesson 04 · Course library</small></div><div className="nx-video-list"><b>Course lessons</b><span>01　Introduction <CheckCircle2 size={12}/></span><span>02　Core concepts <CheckCircle2 size={12}/></span><span>03　Deep dive <Play size={12}/></span></div></div>,
    live: <div className="nx-preview-live"><div className="nx-live-top"><span><i/> LIVE CLASSROOM</span><small>● SESSION READY</small></div><div className="nx-live-screen"><div className="nx-live-avatar">N</div><b>Live learning,<br/>connected.</b><span>Interactive educator-led sessions</span></div><div className="nx-live-controls"><i>◉</i><i>▣</i><i>♫</i><i>▤</i><b>Join session <ArrowRight size={12}/></b></div></div>,
    tests: <div className="nx-preview-test"><div className="nx-test-top"><span>ASSESSMENT CENTRE</span><b>•••</b></div><small>WEEKLY PRACTICE · MATHEMATICS</small><h4>Test your understanding.</h4><div className="nx-test-question">Q. If 3x + 5 = 20, what is x?</div><div className="nx-test-option">A. 3</div><div className="nx-test-option selected">B. 5 <CheckCircle2 size={12}/></div><div className="nx-test-option">C. 7</div><div className="nx-test-progress"><span/></div><small>QUESTION 04 OF 20</small></div>,
    operations: <div className="nx-preview-ops"><div className="nx-ops-side"><b>N</b><i>▦</i><i>♙</i><i>▤</i><i>⚙</i></div><div className="nx-ops-main"><small>ORGANISATION WORKSPACE</small><h4>Good morning, Admin</h4><p>Here’s your institution at a glance.</p><div className="nx-ops-stats"><span><small>Students</small><b>Directory</b></span><span><small>Faculty</small><b>Teachers</b></span><span><small>Academics</small><b>Classes</b></span></div><div className="nx-ops-list"><b>Recent activity</b><span>New learner record <i>Updated</i></span><span>Course published <i>Today</i></span></div></div></div>
  };
  return <div className={`nx-feature-preview nx-preview-${type}`}><div className="nx-preview-browser"><i/><i/><i/><span>nexus.softzentechnology.com</span></div>{previews[type]}<div className="nx-preview-caption">SOFTZEN NEXUS · CONCEPTUAL INTERFACE</div></div>;
}

function SoftzenNexus() {
  const [activeFaq, setActiveFaq] = useState(0);
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    document.title = "Softzen Nexus | Learning Management Cloud";
    const description = "Build your branded learning platform with Softzen Nexus. Courses, learner apps, video learning, assessments and organisation management.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement("meta"); meta.name = "description"; document.head.appendChild(meta); }
    meta.setAttribute("content", description);
    return () => { document.title = "Softzen Nexus | Your Branded Learning Platform"; };
  }, []);

  const faqs = [
    ["What is Softzen Nexus?", "Softzen Nexus is a learning management cloud designed to help schools, coaching institutes, educators and learning businesses manage digital learning, courses, learners and organisation operations."],
    ["Can an organisation have its own branded website?", "Nexus is designed to support organisation-specific digital experiences, including a branded website and learner-facing presence. Available customisation depends on the organisation setup."],
    ["Can we offer recorded and live learning?", "The platform is designed to bring recorded learning and live learning workflows together, so organisations can shape blended learning journeys."],
    ["Does Nexus support course payments and validity?", "Nexus includes course and commerce workflows designed to connect enrolment, payment and course access validity. Payment gateway availability depends on configuration."],
    ["Can multiple schools or organisations use the platform?", "Nexus follows a multi-organisation approach with separate organisation workspaces and role-based access."],
    ["How can we see whether Nexus fits our institution?", "Request a product walkthrough. The Softzen team can understand your learning model and explain the relevant modules, setup and implementation scope."]
  ];

  return <>
    <Navbar />
    <main className="nexus-page nx-marketing">
      <section className="nx-hero">
        <div className="nx-hero-glow"/>
        <div className="nx-container nx-hero-grid">
          <div className="nx-hero-copy">
            <div className="nx-kicker"><span/> THE LEARNING MANAGEMENT CLOUD</div>
            <h1>Teach what you love.<br/>Build your brand.<br/><em>Grow with Nexus.</em></h1>
            <p>Turn what you know into a learning business of your own. Softzen Nexus helps educators, coaches, course creators, entrepreneurs and institutions launch a branded learning platform — with courses, learner experiences and the tools to manage it all.</p>
            <div className="nx-hero-actions">
              <a className="nx-btn-primary" href="mailto:sales@softzentechnology.com?subject=Softzen%20Nexus%20Demo%20Request">Book a free product demo <ArrowRight size={17}/></a>
              <a className="nx-btn-text" href="#nx-platform">Explore the platform <span>↓</span></a>
            </div>
            <div className="nx-trustline"><span><CheckCircle2/> Built for learning organisations</span><span><CheckCircle2/> Multi-organisation platform</span><span><CheckCircle2/> Web + mobile experiences</span></div>
          </div>
          <div className="nx-hero-art">
            <div className="nx-hero-art-glow"/>
            <div className="nx-dashboard">
              <div className="nx-dash-top"><div className="nx-logo-square">N</div><div><b>SOFTZEN NEXUS</b><small>LEARNING CLOUD</small></div><span>ORGANISATION PORTAL <i/></span></div>
              <div className="nx-dash-body"><aside><b>⌂</b><span>▦</span><span>♙</span><span>▤</span><span>◷</span><span>⚙</span></aside><div className="nx-dash-content"><small>OVERVIEW / DASHBOARD</small><h3>Welcome to your<br/><em>learning workspace.</em></h3><p>Everything your organisation needs to manage learning.</p><div className="nx-dash-metrics"><div><small>ACADEMIC</small><b>Students</b><span>Manage records</span></div><div><small>FACULTY</small><b>Teachers</b><span>Manage educators</span></div><div><small>LEARNING</small><b>Courses</b><span>Manage content</span></div></div><div className="nx-dash-activity"><b>Learning operations</b><span><i/> Course & batch management</span><span><i/> Learner engagement</span><span><i/> Fees & academic workflows</span></div></div></div>
            </div>
            <div className="nx-float nx-float-a"><span><Smartphone/></span><div><b>Your branded app</b><small>A familiar learner experience</small></div></div>
            <div className="nx-float nx-float-b"><span><Video/></span><div><b>Learning, uninterrupted</b><small>Courses and video content</small></div></div>
          </div>
        </div>
        <div className="nx-hero-bottom nx-container"><span>ONE CONNECTED PLATFORM</span><b>WEBSITE</b><i/> <b>COURSES</b><i/> <b>LEARNER APP</b><i/> <b>ACADEMICS</b><i/> <b>INSIGHTS</b></div>
      </section>

      <section className="nx-position" id="nx-platform"><div className="nx-container nx-position-grid"><div><span className="nx-section-tag">MORE THAN AN LMS</span><h2>Everything behind a great learning experience.<br/><em>Finally, in sync.</em></h2></div><p>From the first course discovery to the everyday classroom workflow, Nexus brings the essential parts of your learning business into one connected environment. Spend less time managing disconnected tools and more time creating meaningful learning experiences.</p></div></section>

      <section className="nx-pillars"><div className="nx-container"><div className="nx-section-head"><span className="nx-section-tag">THE NEXUS PLATFORM</span><h2>One platform.<br/><em>Every part of learning.</em></h2><p>Designed to connect your digital presence, learning delivery and organisation operations.</p></div><div className="nx-pillar-grid">{platformPillars.map(({icon:Icon,title,text},i)=><article key={title}><span className="nx-pillar-icon"><Icon/></span><small>0{i+1}</small><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="nx-feature-story"><div className="nx-container"><div className="nx-story-heading"><span className="nx-section-tag">A CLOSER LOOK</span><h2>Powerful tools for<br/><em>the entire learning journey.</em></h2><p>Explore the experiences that help your organisation teach, manage, engage and grow.</p></div>
        <div className="nx-feature-list">{featureGroups.map((feature,i)=>{const Icon=feature.icon;return <article className={`nx-feature-row ${i%2?"reverse":""}`} id={`nx-${feature.id}`} key={feature.id}><div className="nx-feature-copy"><span className="nx-feature-number">{feature.number} / {feature.label}</span><h3>{feature.title}</h3><p>{feature.text}</p><ul>{feature.points.map(point=><li key={point}><CheckCircle2/>{point}</li>)}</ul><a href="mailto:sales@softzentechnology.com?subject=Softzen%20Nexus%20Feature%20Enquiry">Discuss this capability <ArrowRight/></a></div><NexusPreview type={feature.visual}/></article>})}</div>
      </div></section>

      <section className="nx-audience" id="nx-audience"><div className="nx-container"><div className="nx-audience-head"><div><span className="nx-section-tag">YOUR KNOWLEDGE. YOUR BRAND. YOUR BUSINESS.</span><h2>Built for people<br/><em>who teach, create & grow.</em></h2></div><p>Whether you are an educator building your first course, a coach growing a community, a solopreneur monetising expertise or an institution managing thousands of learners — Nexus gives you a platform to make learning your own.</p></div><div className="nx-audience-grid">{audiences.map(({icon:Icon,title,text})=><article key={title}><Icon/><h3>{title}</h3><p>{text}</p><a href="mailto:sales@softzentechnology.com?subject=Softzen%20Nexus%20Enquiry">Explore fit <ArrowRight/></a></article>)}</div></div></section>

      <section className="nx-architecture"><div className="nx-container nx-architecture-grid"><div><span className="nx-section-tag">ONE PLATFORM. DISTINCT WORKSPACES.</span><h2>Every role gets<br/><em>the right experience.</em></h2><p>Designed around a multi-organisation structure, Nexus separates platform-level administration from each organisation’s day-to-day learning operations.</p><a href="#nx-demo" className="nx-btn-primary">See how it works <ArrowRight/></a></div><div className="nx-role-stack"><div><span>01</span><i><Layers3/></i><section><b>Platform administration</b><small>Manage organisations and platform-level controls.</small></section><em>SUPER ADMIN</em></div><div><span>02</span><i><Building2/></i><section><b>Organisation workspace</b><small>Manage institution, people, academics and operations.</small></section><em>ORG ADMIN</em></div><div><span>03</span><i><GraduationCap/></i><section><b>Educator experience</b><small>Organise courses, classes, content and learner activity.</small></section><em>TEACHER</em></div><div><span>04</span><i><BookOpen/></i><section><b>Learner experience</b><small>Access courses, lessons, tests and learning resources.</small></section><em>STUDENT</em></div></div></div></section>

      <section className="nx-security"><div className="nx-container nx-security-grid"><div className="nx-security-mark"><ShieldCheck/><span>ACCESS<br/>BY DESIGN</span></div><div><span className="nx-section-tag">CONTROL. CLARITY. CONFIDENCE.</span><h2>Learning access with<br/><em>the right controls.</em></h2><p>Bring role-based permissions, organisation-specific workspaces and course access rules together. Build a learning environment where the right people can reach the right resources.</p><div className="nx-security-points"><span><LockKeyhole/> Role-based permissions</span><span><BadgeCheck/> Course access controls</span><span><CloudUpload/> Managed content workflows</span></div></div></div></section>

      <section className="nx-faq"><div className="nx-container nx-faq-grid"><div><span className="nx-section-tag">GOOD QUESTIONS</span><h2>Everything you need<br/>to know before<br/><em>getting started.</em></h2><p>Still deciding whether Nexus fits your learning model? Talk to our team.</p><a href="mailto:sales@softzentechnology.com?subject=Softzen%20Nexus%20Consultation">Talk to a product specialist <ArrowRight/></a></div><div className="nx-faq-list">{faqs.map(([q,a],i)=><article className={activeFaq===i?"active":""} key={q}><button onClick={()=>setActiveFaq(activeFaq===i?-1:i)}>{q}<ChevronDown/></button>{activeFaq===i&&<p>{a}</p>}</article>)}</div></div></section>

      <section className="nx-final-cta" id="nx-demo"><div className="nx-cta-glow"/><div className="nx-container nx-final-inner"><span className="nx-section-tag">YOUR KNOWLEDGE CAN GO FURTHER</span><h2>Your next chapter<br/><em>starts with Nexus.</em></h2><p>Bring your ideas, expertise and ambition. We’ll help you explore how to launch your own branded learning platform with Softzen Nexus.</p><div><a className="nx-btn-primary" href="mailto:sales@softzentechnology.com?subject=Softzen%20Nexus%20Demo%20Request">Book your free demo <ArrowRight/></a><a className="nx-btn-text" href="mailto:enquiry@softzentechnology.com">enquiry@softzentechnology.com</a></div></div></section>
    </main>
    <Footer variant="nexus"/>
  </>;
}
export default SoftzenNexus;
