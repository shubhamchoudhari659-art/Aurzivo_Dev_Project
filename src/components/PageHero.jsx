import {motion} from 'framer-motion';
import Breadcrumbs from './Breadcrumbs.jsx';

export default function PageHero({eyebrow, title, highlight, description, image, children}) {
  return (
    <section className={`page-hero${image ? ' page-hero-image' : ''}`} style={image ? {'--page-hero-image': `url("${image}")`} : undefined}>
      <div className="container page-hero-content">
        <Breadcrumbs />
        <motion.div initial={{opacity: 0, y: 18}} animate={{opacity: 1, y: 0}} transition={{duration: 0.45}}>
          <p className="eyebrow"><span />{eyebrow}</p>
          <h1>{title}{highlight && <> <span>{highlight}</span></>}</h1>
          <p className="page-hero-description">{description}</p>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
