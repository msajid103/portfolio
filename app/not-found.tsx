import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap py-32">
      <p className="label">404</p>
      <h1 className="display h-xl mt-4 max-w-[12ch]">That page does not exist.</h1>
      <Link href="/" className="btn btn-line mt-10">Back to home</Link>
    </section>
  );
}
