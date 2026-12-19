const Card = ({ children, className = '', ...props }) => (
  <div className={`border border-ink/15 bg-white ${className}`} {...props}>
    {children}
  </div>
);

const CardHeader = ({ children, className = '' }) => (
  <div className={`border-b border-ink/15 px-6 py-4 ${className}`}>{children}</div>
);

const CardBody = ({ children, className = '' }) => (
  <div className={`px-6 py-4 ${className}`}>{children}</div>
);

const CardFooter = ({ children, className = '' }) => (
  <div className={`border-t border-ink/15 bg-ink/[0.03] px-6 py-4 ${className}`}>{children}</div>
);

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;
