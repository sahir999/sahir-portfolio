import { PfIcon } from "@/components/portfolio/PfIcon";
import { profile, socials } from "@/resources/portfolio";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="pf-footer">
      <div className="pf-container pf-footer-inner">
        <p>
          © {year} {profile.name}
        </p>
        <div className="pf-footer-social">
          {socials.map((s) => (
            <a key={s.name} href={s.href} aria-label={s.name} title={s.name} target="_blank" rel="noopener noreferrer">
              <PfIcon name={s.icon} size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
