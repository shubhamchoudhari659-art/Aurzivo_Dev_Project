import {useMemo, useState} from 'react';
import {ArrowRight, BookOpen, Clock3, Menu, Search, Star, Users, X} from 'lucide-react';
import {Link} from 'react-router-dom';
import DemoPageScrollReveal from '../../components/DemoPageScrollReveal.jsx';

const courses = [
  {title: 'Product Design Fundamentals', category: 'Design', duration: '8 weeks', students: '1.8k', rating: '4.9', level: 'Beginner', description: 'Go from first sketch to a polished, user-tested digital experience.', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=84'},
  {title: 'Modern Business Strategy', category: 'Business', duration: '6 weeks', students: '2.4k', rating: '4.8', level: 'All levels', description: 'Turn customer insight into a clear, practical growth plan.', image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=84'},
  {title: 'Creative Development', category: 'Technology', duration: '10 weeks', students: '3.1k', rating: '4.9', level: 'Intermediate', description: 'Build modern web experiences with a hands-on project approach.', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=84'},
  {title: 'Brand Storytelling', category: 'Design', duration: '5 weeks', students: '980', rating: '4.8', level: 'Intermediate', description: 'Shape a clear brand voice and a visual world people remember.', image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=900&q=84'},
  {title: 'Data for Better Decisions', category: 'Technology', duration: '7 weeks', students: '1.2k', rating: '4.9', level: 'Beginner', description: 'Turn everyday business data into confident, useful decisions.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=84'},
  {title: 'Building a Modern Team', category: 'Business', duration: '4 weeks', students: '760', rating: '4.7', level: 'All levels', description: 'Create a collaborative culture that helps good work happen.', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=84'},
];

export default function EducationDemo() {
  const [navOpen, setNavOpen] = useState(false);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('All levels');
  const [enrolled, setEnrolled] = useState([]);

  const filteredCourses = useMemo(() => courses.filter((course) => (category === 'All' || course.category === category) && (level === 'All levels' || course.level === level) && `${course.title} ${course.description}`.toLowerCase().includes(query.toLowerCase())), [category, level, query]);
  const toggleEnrollment = (title) => setEnrolled((current) => current.includes(title) ? current.filter((course) => course !== title) : [...current, title]);

  return (
    <main className="education-demo demo-page">
      <DemoPageScrollReveal>
      <nav className="education-nav" aria-label="Education demo navigation">
        <Link className="education-brand" to="/demos/education"><span>N</span><b>NORTHSTAR<br /><small>LEARNING</small></b></Link>
        <button type="button" aria-label="Toggle menu" onClick={() => setNavOpen((open) => !open)}>{navOpen ? <X /> : <Menu />}</button>
        <div className={navOpen ? 'is-open' : ''}><a href="#education-courses">Courses</a><a href="#education-paths">Learning Paths</a><a href="#education-about">For Teams</a><a className="education-nav-cta" href="#education-courses">Explore Courses</a></div>
      </nav>
      <header className="education-hero">
        <div className="education-hero-copy">
          <p className="education-hero-kicker"><span /> LEARN WITH PURPOSE</p>
          <h1>Build skills.<br /><em>Shape what&apos;s next.</em></h1>
          <span>Practical programmes led by people working at the edge of design, technology and business.</span>
          <form onSubmit={(event) => event.preventDefault()}>
            <Search aria-hidden="true" />
            <input aria-label="Search courses" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="What do you want to learn?" />
            <button type="submit">Find a course <ArrowRight /></button>
          </form>
          <div className="education-hero-note"><Users /><span><b>Join 38,000+ curious minds</b><small>Learning that moves your career forward.</small></span></div>
        </div>
        <div className="education-hero-visual">
          <img src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=1100" alt="Students learning in a classroom" fetchPriority="high" />
          <div className="education-visual-label"><span>YOUR NEXT CHAPTER</span><b>Starts with one idea.</b></div>
          <div className="education-float-card"><span>LEARNER RATING</span><strong>4.9 <Star fill="currentColor" /></strong><small>from 12,000+ learners</small></div>
        </div>
      </header>
      <section className="education-stats" aria-label="Northstar Learning at a glance"><div><b>120<span>+</span></b><small>Expert-led courses</small></div><div><b>38<span>k</span></b><small>Active learners</small></div><div><b>92<span>%</span></b><small>Course completion</small></div><div><b>4.9<span>/5</span></b><small>Learner rating</small></div></section>
      <section className="education-courses" id="education-courses">
        <div className="education-section-heading">
          <div><p>THE NORTHSTAR COURSE LIBRARY</p><h2>Make room for <em>what&apos;s next.</em></h2><span>Expert-led learning, shaped around the work you want to do.</span></div>
          <div className="education-category-tabs" aria-label="Filter courses">
            {['All', 'Design', 'Business', 'Technology'].map((item) => <button type="button" className={category === item ? 'is-active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)} key={item}>{item}</button>)}
          </div>
        </div>
        <div className="education-course-controls"><span>{filteredCourses.length} courses match your interests</span><label>Experience level <select value={level} onChange={(event) => setLevel(event.target.value)}><option>All levels</option><option>Beginner</option><option>Intermediate</option></select></label></div>
        <div className="education-course-grid">
          {filteredCourses.map((course, index) => (
            <article key={course.title}>
              <div className="education-course-image">
                <img src={course.image} alt="" loading="lazy" />
                <span>{course.category}</span>
                {index === 0 && <b className="education-course-featured">POPULAR</b>}
              </div>
              <div className="education-course-copy">
                <p className="education-course-meta"><span><Clock3 /> {course.duration}</span><i /><span>{course.level}</span></p>
                <h3>{course.title}</h3>
                <p className="education-course-description">{course.description}</p>
                <div className="education-course-footer">
                  <span><Star fill="currentColor" /> {course.rating} <i /> {course.students} learners</span>
                  <button type="button" className={enrolled.includes(course.title) ? 'is-enrolled' : ''} aria-pressed={enrolled.includes(course.title)} onClick={() => toggleEnrollment(course.title)}>{enrolled.includes(course.title) ? 'Remove from plan' : 'Add to plan'} <ArrowRight /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {filteredCourses.length === 0 && <div className="education-no-results"><Search /><b>No courses found</b><span>Try a different search or choose another subject.</span><button type="button" onClick={() => {setQuery(''); setCategory('All'); setLevel('All levels');}}>Clear filters</button></div>}
      </section>
      <section className="education-paths" id="education-paths"><div><p>LEARNING PATHS</p><h2>Direction, not<br /><em>information overload.</em></h2></div><div className="education-path-list"><article><span>01</span><div><b>Foundation</b><p>Core concepts and practical tools</p></div><ArrowRight /></article><article><span>02</span><div><b>Specialisation</b><p>Deeper skills for a chosen field</p></div><ArrowRight /></article><article><span>03</span><div><b>Portfolio</b><p>Real projects that demonstrate growth</p></div><ArrowRight /></article></div></section>
      <section className="education-about" id="education-about"><BookOpen /><div><p>FOR ORGANISATIONS</p><h2>Build capability across your team.</h2></div><a href="#education-courses">Discuss a Learning Plan <ArrowRight /></a></section>
      {enrolled.length > 0 && <p className="education-enrollment-status" role="status">{enrolled.length} {enrolled.length === 1 ? 'course' : 'courses'} in your learning plan: {enrolled.join(', ')}.</p>}
      <Link className="demo-back-link education-back" to="/#website-demos">← Back to AURZIVO demos</Link>
      </DemoPageScrollReveal>
    </main>
  );
}
