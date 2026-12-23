import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-site flex min-h-svh flex-col items-center justify-center py-40 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display mt-6 text-5xl lg:text-7xl">Page not found</h1>
      <p className="mt-6 max-w-md text-navy-600">The page you are looking for has moved or no longer exists.</p>
      <Link href="/" className="btn btn-primary mt-10">
        Return Home
      </Link>
    </section>
  );
}
