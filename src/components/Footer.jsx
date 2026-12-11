import { useState } from "react";
import { Instagram, Linkedin, Youtube, Facebook, Twitter, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const HQ_MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.5856320276266!2d72.9996302!3d19.169607199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce8cb8205a6d%3A0x3ecdf1de6f56b8c2!2sMagic%20Bus%20India%20Foundation!5e0!3m2!1sen!2sin!4v1796985211318!5m2!1sen!2sin";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/magic.bus/", Icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/magic-bus", Icon: Linkedin },
  { label: "Facebook", href: "https://www.facebook.com/magicbusindia", Icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/user/magicbusin", Icon: Youtube },
  { label: "X (Twitter)", href: "https://twitter.com/magicbusindia", Icon: Twitter },
];

const linkCls = "font-medium hover:text-brand-yellow transition-colors";

/* A footer column. On a phone it opens on tap. On a computer its content is always shown. */
function FooterColumn({ title, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10 pb-3 md:border-0 md:pb-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-1 py-2 -my-2 text-left text-base font-semibold tracking-tight text-white md:pointer-events-none md:my-0 md:mb-3 md:py-0 md:text-lg"
      >
        {title}
        <ChevronDown className={`h-4 w-4 text-white/50 transition-transform duration-300 md:hidden ${open ? "rotate-180" : ""}`} />
      </button>
      {/* Phones: shown when the column is opened */}
      {open && <div className="mt-4 md:hidden">{children}</div>}
      {/* Computers: always shown */}
      <div className="hidden md:block">{children}</div>
    </div>
  );
}

/* A group inside a column. On a computer its sub pages appear when the pointer is over the group name. On a phone they are always listed. */
function HoverGroup({ to, label, children }) {
  return (
    <div className="group/item mt-4 first:mt-0">
      {to ? (
        <Link to={to} className="block font-semibold text-white hover:text-brand-yellow transition-colors">
          {label}
        </Link>
      ) : (
        <p className="font-semibold text-white">{label}</p>
      )}
      {children && (
        <ul className="mt-2 space-y-2 md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-300 md:group-hover/item:max-h-[32rem] md:group-hover/item:opacity-100">
          {children}
        </ul>
      )}
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setEmail("");
  }

  return (
    <footer className="bg-gray-900 text-gray-300 text-sm">
      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-8 items-start">

          {/* ABOUT US */}
          <FooterColumn title="About Us">
            <ul className="space-y-2">
              <li><Link to="/about-us" className={linkCls}>About Magic Bus</Link></li>
              <li><Link to="/our-approach" className={linkCls}>Our Approach</Link></li>
              <li><Link to="/who-we-are" className={linkCls}>Who We Are</Link></li>
              <li><Link to="/our-team" className={linkCls}>Our Team</Link></li>
              <li><Link to="/our-culture" className={linkCls}>Our Culture</Link></li>
              <li><Link to="/board-of-directors" className={linkCls}>Board of Directors</Link></li>
            </ul>
          </FooterColumn>

          {/* PROGRAMMES: three programmes; hover one to see its sub pages */}
          <FooterColumn title="Programmes">
            <HoverGroup to="/adolescent-programme" label="Adolescent Programme">
              <li><Link to="/government-partnership-programme" className={linkCls}>Government Partnership Programme</Link></li>
              <li><Link to="/school-to-work" className={linkCls}>School-to-Work Transition Framework</Link></li>
              <li><Link to="/sports-for-development" className={linkCls}>Sports for Development</Link></li>
              <li><Link to="/community-engagement" className={linkCls}>Community Engagement</Link></li>
              <li><Link to="/academic-intervention" className={linkCls}>Academic Intervention</Link></li>
              <li><Link to="/future-readiness" className={linkCls}>Future Readiness</Link></li>
              <li><Link to="/government-partnerships" className={linkCls}>Government Partnerships</Link></li>
              <li><Link to="/youth-for-change-fellowship-programme" className={linkCls}>Youth for Change Fellowship Programme</Link></li>
              <li><Link to="/mb-dost" className={linkCls}>MB Dost</Link></li>
            </HoverGroup>

            <HoverGroup to="/livelihood-programme" label="Livelihood Programme">
              <li><Link to="/youth-skilling-programme" className={linkCls}>Standard Skilling Program for Youth</Link></li>
              <li><Link to="/connect-with-work" className={linkCls}>Connect With Work</Link></li>
              <li><Link to="/digital-skilling" className={linkCls}>Digital Skilling</Link></li>
              <li><Link to="/entrepreneurship-development-programme" className={linkCls}>Entrepreneurship Development</Link></li>
              <li><Link to="/livelihood-programme" className={linkCls}>Rural Youth Livelihoods</Link></li>
              <li><Link to="/futurex" className={linkCls}>Future X</Link></li>
            </HoverGroup>

            <HoverGroup to="/employee-volunteering" label="Employee Volunteering Programme" />
          </FooterColumn>

          {/* PARTNERS */}
          <FooterColumn title="Partners">
            <ul className="space-y-2">
              <li><Link to="/corporate-partners" className={linkCls}>Corporate Partners</Link></li>
              <li><Link to="/foundation-partners" className={linkCls}>Foundations & Institutions</Link></li>
              <li><Link to="/government-partners" className={linkCls}>Government Partners</Link></li>
              <li><Link to="/knowledge-partners" className={linkCls}>Knowledge Partners</Link></li>
              <li><Link to="/employment-partners" className={linkCls}>Employment Partners</Link></li>
              <li><Link to="/partner" className={linkCls}>Partner Connect</Link></li>
            </ul>
          </FooterColumn>

          {/* RESOURCES: three groups; hover a group to see its pages */}
          <FooterColumn title="Resources">
            <HoverGroup label="Reports & Publications">
              <li><Link to="/impact-reports" className={linkCls}>Impact Reports</Link></li>
              <li><Link to="/annual-reports" className={linkCls}>Annual Reports</Link></li>
              <li><Link to="/gender-journey-report" className={linkCls}>Gender Journey Report</Link></li>
              <li><Link to="/flfpr-report" className={linkCls}>FLFPR Report</Link></li>
              <li><Link to="/certifications" className={linkCls}>Certifications</Link></li>
            </HoverGroup>

            <HoverGroup label="Media & Stories">
              <li><Link to="/events" className={linkCls}>Events</Link></li>
              <li><Link to="/podcasts" className={linkCls}>Podcasts</Link></li>
              <li><Link to="/gallery" className={linkCls}>Gallery</Link></li>
              <li><Link to="/news" className={linkCls}>News</Link></li>
              <li><Link to="/blogs" className={linkCls}>Blogs</Link></li>
              <li><a href="#" className={linkCls}>Podcast</a></li>
              <li><a href="#" className={linkCls}>Web Stories</a></li>
              <li><a href="#" className={linkCls}>Success Stories</a></li>
              <li><a href="#" className={linkCls}>Testimonials</a></li>
              <li><a href="#" className={linkCls}>Awards</a></li>
            </HoverGroup>

            <HoverGroup label="Help & Support">
              <li><Link to="/faq" className={linkCls}>FAQs</Link></li>
            </HoverGroup>
          </FooterColumn>

          {/* INTERNATIONAL PRESENCE */}
          <FooterColumn title="International Presence">
            <ul className="space-y-2 mb-4">
              <li><a href="#" className={linkCls}>Magic Bus USA</a></li>
              <li><a href="#" className={linkCls}>Magic Bus UK</a></li>
            </ul>

            <p className="font-semibold text-white">Life @ Magic Bus</p>
            <ul className="space-y-2 mt-2 mb-4">
              <li><Link to="/work-with-us" className={linkCls}>Work With Us</Link></li>
              <li><Link to="/mb-academy" className={linkCls}>MB Academy</Link></li>
              <li><Link to="/darwinbox" className={linkCls}>Darwin (Employee Login)</Link></li>
              <li><Link to="/learning-development" className={linkCls}>Learning & Development</Link></li>
            </ul>

            <p className="font-semibold text-white">India Locations</p>
            <ul className="space-y-2 mt-2">
              <li><a href="#" className={linkCls}>Mumbai</a></li>
              <li><a href="#" className={linkCls}>Hyderabad</a></li>
              <li><a href="#" className={linkCls}>Kolkata</a></li>
              <li><a href="#" className={linkCls}>Noida</a></li>
            </ul>
          </FooterColumn>

          {/* CONNECT WITH US — always visible: address, map, phone, email, social icons and subscribe form */}
          <div>
            <h2 className="text-base font-semibold tracking-tight text-white mb-4">
              Connect With Us
            </h2>

            <p className="leading-relaxed mb-3">
              <strong>Magic Bus India Foundation - Headquarters</strong><br />
              3rd Floor, Reliable Plaza,<br />
              Thane Belapur Road,<br />
              Airoli, Navi Mumbai - 400708
            </p>

            <p className="mb-1">Phone: 022 62434848</p>
            <p className="mb-3">Email: info@magicbusindia.org</p>

            <iframe
              title="Magic Bus India Foundation headquarters map"
              src={HQ_MAP_SRC}
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mb-4 rounded-lg"
            />

            <div className="flex flex-wrap gap-4 mb-5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="hover:scale-110 hover:text-brand-yellow transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <p className="font-semibold text-white mb-1">
              Subscribe for updates
            </p>
            <form onSubmit={handleSubmit} className="space-y-1">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-2 py-1.5 bg-white/10 border border-white/20 rounded text-sm text-white placeholder-gray-400 focus:outline-none focus:border-brand-yellow transition-colors"
              />
              <button className="w-full bg-brand-red hover:bg-brand-yellow hover:text-brand-black py-1.5 rounded text-sm font-semibold text-white transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-2 border-t border-white/10 pt-8 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Magic Bus. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            <Link to="/contact" className="underline hover:text-brand-yellow transition-colors">Contact Us</Link>
            <Link to="/donate" className="underline hover:text-brand-yellow transition-colors">Donate</Link>
            <Link to="/privacy-policy" className="underline hover:text-brand-yellow transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="underline hover:text-brand-yellow transition-colors">Terms & Conditions</Link>
            <Link to="/refund-policy" className="underline hover:text-brand-yellow transition-colors">Refund Policy</Link>
            <Link to="/posh-policy" className="underline hover:text-brand-yellow transition-colors">POSH Policy</Link>
            <Link to="/child-protection-policy" className="underline hover:text-brand-yellow transition-colors">Child Protection Policy</Link>
            <Link to="/isms-policy" className="underline hover:text-brand-yellow transition-colors">ISMS Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
