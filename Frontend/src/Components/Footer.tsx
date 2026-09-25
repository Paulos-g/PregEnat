import {
  FaArrowUp,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import PregEnat from "../assets/PregEnatLogo.png";

const exploreLinks = [
  "Pregnancy Guide",
  "Trimester Tracker",
  "Due Date Calculator",
  "Baby Names",
];

const careLinks = [
  "Nutrition Plans",
  "Baby Development",
  "Postpartum Recovery",
  "Emergency Guide",
];

const companyLinks = ["About Us", "Our Team", "Blog", "Contact Us"];

function Footer() {
  return (
    <footer className="relative bg-[linear-gradient(110deg,#180b1a,#0d1425)] text-slate-400">
      {/* 100% Responsive Top Curved Arch Transition */}
      <div className="w-full overflow-hidden leading-none bg-transparent -mt-10 sm:-mt-14 md:-mt-16 pointer-events-none">
        <svg
          className="relative block w-full h-12 sm:h-16 md:h-20 text-[#180b1a] fill-current"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,120 C480,15 960,15 1440,120 L1440,120 L0,120 Z" />
        </svg>
      </div>

      <div className="px-6 pb-6 pt-8 min-[900px]:px-10">
        <div className="mx-auto grid w-full max-w-[1540px] gap-12 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <a
              className="flex items-center gap-3"
              href="#home"
              aria-label="PregEnat home"
            >
              <img
                className="size-14 object-contain"
                src={PregEnat}
                alt="PregEnat"
              />
              <strong className="font-serif text-2xl text-pink-300">
                Preg<span className="text-sky-300">Enat</span>
              </strong>
            </a>
            <p className="mt-5 max-w-82.5 text-base leading-7">
              Nurturing mothers from the first heartbeat through your baby&apos;s
              first year.
            </p>
            <div className="mt-7 flex gap-3">
              {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon) => (
                <a
                  className="grid size-11 place-items-center rounded-full border border-slate-600 text-lg transition hover:-translate-y-1 hover:border-pink-400 hover:text-pink-400"
                  href="#social"
                  key={Icon.name}
                  aria-label="Social media"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
          <FooterColumn title="Explore" links={exploreLinks} />
          <FooterColumn title="Health & Care" links={careLinks} />
          <FooterColumn title="Company" links={companyLinks} />
        </div>
        <div className="mx-auto mt-14 flex w-full max-w-[1540px] flex-col gap-5 border-t border-slate-700/70 pt-6 text-sm min-[800px]:flex-row min-[800px]:items-center min-[800px]:justify-between">
          <p>
            © 2026 PregEnat. All rights reserved. Made with{" "}
            <span className="text-pink-400">♥</span> for mothers everywhere.
          </p>
          <div className="flex flex-wrap gap-6">
            <a className="transition hover:text-pink-300" href="#privacy">
              Privacy Policy
            </a>
            <a className="transition hover:text-pink-300" href="#terms">
              Terms of Service
            </a>
            <a className="transition hover:text-pink-300" href="#cookies">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
      <a
        className="fixed bottom-6 right-6 z-50 grid size-14 place-items-center rounded-full bg-pink-500 text-xl text-white shadow-[0_10px_24px_rgb(236_85_155/35%)] transition hover:-translate-y-1 hover:bg-pink-600"
        href="#home"
        aria-label="Back to top"
      >
        <FaArrowUp />
      </a>
    </footer>
  );
}

interface FooterColumnProps {
  title: string;
  links: string[];
}

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h3 className="text-lg font-bold uppercase tracking-[0.08em] text-slate-200">
        {title}
      </h3>
      <ul className="mt-5 grid gap-4">
        {links.map((link) => (
          <li key={link}>
            <a
              className="transition hover:text-pink-300"
              href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Footer;
