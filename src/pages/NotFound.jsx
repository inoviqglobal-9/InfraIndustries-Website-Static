import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import SEO from '../components/common/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        path="/404"
        description="The page you are looking for could not be found."
      />
      <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#0B1424] px-4 py-32 text-center text-white">
        <div aria-hidden="true" className="bg-arch-grid bg-grid absolute inset-0 opacity-60" />

        <div className="relative max-w-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F97316]/40 bg-[#F97316]/10 text-[#F97316]">
            <Compass className="h-8 w-8" />
          </div>
          <p className="mt-6 font-heading text-7xl font-extrabold tracking-tight text-[#F97316] sm:text-8xl">
            404
          </p>
          <h1 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
            The route you requested does not exist or may have been moved. Return to our homepage
            or browse our infrastructure factors and product catalogue.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-md bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Homepage</span>
            </Link>
            <Link
              to="/factors"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#F97316] hover:text-[#F97316]"
            >
              <span>View Factors</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
