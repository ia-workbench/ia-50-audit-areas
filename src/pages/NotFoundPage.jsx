import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function NotFoundPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[calc(100vh-16rem)] items-center bg-navy-50 py-20">
        <Container className="text-center">
          <p className="text-8xl font-extrabold text-indigo-600" aria-hidden="true">
            404
          </p>
          <h1 className="mt-4 text-3xl font-bold text-navy-900">Page not found</h1>
          <p className="mx-auto mt-3 max-w-md text-navy-600">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved
            or no longer exists.
          </p>
          <Link to="/" className="mt-8 inline-block">
            <Button variant="primary" size="lg">
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Button>
          </Link>
        </Container>
      </main>
      <Footer />
    </>
  );
}
