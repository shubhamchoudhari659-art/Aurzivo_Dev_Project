import {Link, useLocation} from 'react-router-dom';
import {insightPosts} from '../data/insights.js';

const routeLabels = {
  '/about': 'About Us',
  '/contact': 'Contact',
  '/digital': 'AURZIVO DIGITAL',
  '/energy': 'AURZIVO ENERGY',
  '/insights': 'Insights',
  '/work': 'Our Work',
};

export default function Breadcrumbs() {
  const {pathname} = useLocation();
  const segments = pathname.split('/').filter(Boolean);
  if (!segments.length) return null;

  const items = [{label: 'Home', path: '/'}];
  let currentPath = '';

  segments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    const insight = segments[0] === 'insights' && index === 1
      ? insightPosts.find(({slug}) => slug === segment)
      : null;
    items.push({
      label: insight?.title || routeLabels[currentPath] || decodeURIComponent(segment).replace(/-/g, ' '),
      path: currentPath,
    });
  });

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map(({label, path}, index) => (
          <li key={path}>
            {index === items.length - 1
              ? <span aria-current="page">{label}</span>
              : <><Link to={path}>{label}</Link><span aria-hidden="true">/</span></>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
