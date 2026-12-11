
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#102b20] px-6 pb-8 pt-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="text-2xl font-bold tracking-wide">
            WILDLIFE<span className="text-orange-500">.</span>
          </Link>

          <p className="mt-5 max-w-xs leading-7 text-gray-300">
            Working together to protect wildlife, support communities and
            create a sustainable future for nature.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold">Quick Links</h3>
          <ul className="space-y-3 text-gray-300">
            <li><Link href="/" className="hover:text-orange-400">Home</Link></li>
            <li><a href="#about" className="hover:text-orange-400">About</a></li>
            <li><a href="#programmes" className="hover:text-orange-400">Programmes</a></li>
            <li><a href="#projects" className="hover:text-orange-400">Projects</a></li>
            <li><a href="#news" className="hover:text-orange-400">News</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold">Get Involved</h3>
          <ul className="space-y-3 text-gray-300">
            <li><a href="#involved" className="hover:text-orange-400">Volunteer</a></li>
            <li><a href="#involved" className="hover:text-orange-400">Support Conservation</a></li>
            <li><a href="#involved" className="hover:text-orange-400">Partnerships</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold">Contact</h3>
          <p className="leading-7 text-gray-300">
            Have a question or want to work together?
          </p>
          <a
            href="mailto:info@example.org"
            className="mt-3 inline-block text-orange-400 hover:text-orange-300"
          >
            info@example.org
          </a>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl border-t border-white/15 pt-7">
        <div className="flex flex-col justify-between gap-4 text-sm text-gray-400 md:flex-row">
          <p>© {new Date().getFullYear()} Wildlife Conservation. All rights reserved.</p>
          <p>Protecting wildlife. Preserving our future.</p>
        </div>
      </div>
    </footer>
  );
}
