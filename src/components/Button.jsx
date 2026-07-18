import { Link } from 'react-router-dom';

function Button({ children, href, variant = 'primary', className = '' }) {
  const baseClasses = 'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2';
  const variants = {
    primary: 'bg-accent text-white hover:bg-blue-700',
    secondary: 'border border-black/10 bg-white text-black hover:border-accent hover:text-accent',
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <button className={classes}>{children}</button>;
}

export default Button;
