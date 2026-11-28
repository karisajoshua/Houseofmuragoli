import { Link } from "@tanstack/react-router";

export default function Brand({ onClick, dark = false }: { onClick?: () => void; dark?: boolean }) {
  return <Link to="/" onClick={onClick} className="hom-brand" aria-label="House of Mulagoli homepage">
    <img src={dark ? "/images/brand/heritage-mark-dark.webp" : "/images/brand/heritage-mark.webp"} alt="" width="50" height="55" />
    <span><strong>HOUSE OF<br /><b>MULAGOLI</b></strong><small>HERITAGE · IDENTITY · APPAREL</small></span>
  </Link>;
}
