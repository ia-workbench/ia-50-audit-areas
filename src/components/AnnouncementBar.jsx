import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import Container from './ui/Container';

export default function AnnouncementBar() {
  return (
    <div className="bg-indigo-600 text-white" role="banner">
      <Container>
        <div className="flex items-center justify-center gap-2 py-2.5 text-center text-sm">
          <Sparkles className="h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />
          <p>
            <span className="font-semibold">New:</span> Collaborative review workflows are here.{' '}
            <Link
              to="/demo-request"
              className="underline underline-offset-2 hover:text-accent-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600 rounded-sm"
            >
              Request a demo
            </Link>
          </p>
        </div>
      </Container>
    </div>
  );
}
