import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="flex min-h-screen flex-col justify-center bg-white px-5 text-ink sm:px-12">
    <div className="mx-auto w-full max-w-3xl">
      <p className="eyebrow mb-6">Error 404</p>
      <h1 className="text-6xl sm:text-8xl">
        Page not <em>found.</em>
      </h1>
      <p className="mt-6 max-w-md text-lg text-ink/65">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="btn btn-solid mt-10">
        Back to home
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
