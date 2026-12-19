import { Link } from 'react-router-dom';

const UnauthorizedPage = () => (
  <div className="flex min-h-screen flex-col justify-center bg-white px-5 text-ink sm:px-12">
    <div className="mx-auto w-full max-w-3xl">
      <p className="eyebrow mb-6">Error 403</p>
      <h1 className="text-6xl sm:text-8xl">
        Not <em>authorised.</em>
      </h1>
      <p className="mt-6 max-w-md text-lg text-ink/65">
        You do not have permission to view this page.
      </p>
      <Link to="/dashboard" className="btn btn-solid mt-10">
        Back to dashboard
      </Link>
    </div>
  </div>
);

export default UnauthorizedPage;
