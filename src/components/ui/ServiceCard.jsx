import { Link } from 'react-router-dom';
import {
  Banknote,
  Receipt,
  Building2,
  Globe,
  Building,
  Briefcase,
} from 'lucide-react';

const ICON_MAP = {
  Banknote,
  Receipt,
  Building2,
  Globe,
  Building,
  Briefcase,
};

/**
 * ServiceCard — Cyan-rail icon card matching reference `.vc_message_box-solid-icon.vc_color-alert-info`
 *
 * - Solid `#5BC0DE` left icon rail (4px wide)
 * - 1px `#5BC0DE` border, `border-radius: 5px`
 * - White body, subtle hover elevation
 */
export default function ServiceCard({ title, description, icon, to, openInNewTab }) {
  const IconComponent = ICON_MAP[icon] || Briefcase;

  const content = (
    <div
      className="group relative flex overflow-hidden rounded-[5px] border border-cyan-rail bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
    >
      {/* Left cyan rail */}
      <div className="flex w-16 shrink-0 items-center justify-center bg-cyan-rail">
        <IconComponent className="h-6 w-6 text-white" strokeWidth={1.8} />
      </div>

      {/* Content body */}
      <div className="flex-1 p-4">
        <h3 className="mb-2 text-lg font-bold text-text-primary">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-text-muted">
          {description}
        </p>
      </div>
    </div>
  );

  if (openInNewTab) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className="block">
        {content}
      </a>
    );
  }

  return (
    <Link to={to} className="block">
      {content}
    </Link>
  );
}
