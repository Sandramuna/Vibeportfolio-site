import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const defaultTitle = 'Sandra Munachi | Portfolio';
const defaultDescription = 'Placeholder portfolio website for Sandra Munachi — a clean, lightweight introduction to her work, services, and projects.';

function Seo({ title, description }) {
  const location = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | Sandra Munachi` : defaultTitle;
    const fullDescription = description || defaultDescription;

    document.title = fullTitle;
    const metaDescription = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');

    if (metaDescription) metaDescription.setAttribute('content', fullDescription);
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);
    if (ogDescription) ogDescription.setAttribute('content', fullDescription);
    if (twitterTitle) twitterTitle.setAttribute('content', fullTitle);
    if (twitterDescription) twitterDescription.setAttribute('content', fullDescription);
  }, [description, location.pathname, title]);

  return null;
}

export default Seo;
