import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const pages = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about-us' },
  { name: 'Contact', path: '/contact' },
  { name: 'Courses', path: '/courses' },
  { name: 'Domain', path: '/domain' },
  { name: 'Hosting', path: '/hosting' },
  { name: 'Web Projects', path: '/projects/web' },
  { name: 'Mobile Projects', path: '/projects/mobile' },
  { name: 'AI Projects', path: '/projects/ai' },
];

function SearchResults() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const query = queryParams.get('query')?.toLowerCase() || '';

  const filteredPages = pages.filter(page =>
    page.name.toLowerCase().includes(query)
  );

  return (
    <div className="container my-4">
      <h2>Search Results for: "{query}"</h2>
      {filteredPages.length > 0 ? (
        <ul className="list-group mt-3">
          {filteredPages.map((page, idx) => (
            <li key={idx} className="list-group-item">
              <Link to={page.path}>{page.name}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3">No pages found.</p>
      )}
    </div>
  );
}

export default SearchResults;
