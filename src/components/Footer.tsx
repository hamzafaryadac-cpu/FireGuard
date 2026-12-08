import { Link } from 'react-router-dom';
import { LOGO_PATH, NAV_LINKS, SITE_CONFIG } from '@/content/site';
import { SERVICES } from '@/content/services';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1C1F24] text-white border-t border-[#2D3138]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#2D3138]">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" aria-label="Fire Guard Home" className="inline-block">
              <div className="bg-white px-3 py-2 inline-block">
                <img
                  src={LOGO_PATH}
                  alt="Fire Guard — Professional Fire Safety Service"
                  width={100}
                  height={70}
                  className="h-12 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-sm text-[#B6BCC6] leading-relaxed max-w-xs">
              Certified fire-fighting hardware, hydraulic engineering, alarm servicing, and rapid site safety consultations.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-lg uppercase tracking-wide text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B6BCC6]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-lg uppercase tracking-wide text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B6BCC6]">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link to={`/services/${svc.slug}`} className="hover:text-white transition-colors">
                    {svc.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/training" className="hover:text-white transition-colors">
                  Fire Safety Training
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg uppercase tracking-wide text-white mb-4">
              Contact Desk
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B6BCC6]">
              <li>{SITE_CONFIG.phoneDisplay}</li>
              <li className="break-all">{SITE_CONFIG.email}</li>
              <li>{SITE_CONFIG.address}</li>
              <li className="pt-1 text-[#F5A524] font-medium">
                {SITE_CONFIG.coverageArea}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B6BCC6]">
          <p>© {year} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>Consultation-first supply · No online checkout · Standards-aligned engineering</p>
        </div>
      </div>
    </footer>
  );
}
