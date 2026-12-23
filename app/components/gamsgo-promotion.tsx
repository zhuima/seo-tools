import styles from "./gamsgo-promotion.module.css";

const link = {
  href: "https://www.gamsgo.com/share/5zGER",
  rel: "sponsored nofollow noopener noreferrer",
  target: "_blank",
};

const offers = [
  ["🤖", "ChatGPT Plus", "$4.77/mo"],
  ["🎬", "Netflix 4K", "$3.67/mo"],
  ["📺", "YouTube Premium", "$5.67/mo"],
  ["🎨", "Claude / Midjourney", "See plans"],
];

export function GamsGoLink() {
  return (
    <a {...link} className="inline-flex flex-wrap items-center justify-end gap-x-1.5 gap-y-1 whitespace-nowrap text-xs font-medium text-slate-800 hover:text-orange-800 sm:text-sm">
      <span className="rounded-full bg-orange-700 px-2 py-1 text-[11px] text-white">Sponsored</span>
      <span>GamsGo deals</span>
    </a>
  );
}

export default function GamsGoPromotion() {
  return (
    <aside data-nosnippet="" className={styles.promo} aria-label="GamsGo subscription deals">
      <a {...link} className={styles.link}>
        <div className={styles.label}><span>Sponsored</span> GamsGo subscription deals</div>
        <p className={styles.heading}>Save on AI tools and streaming</p>
        <p className={styles.intro}>Before you renew, compare your monthly cost with these shared plans on GamsGo.</p>
        <ul className={styles.offers}>
          {offers.map(([icon, name, price]) => (
            <li key={name}>
              <span aria-hidden="true">{icon}</span>
              <div>{name}<strong>{price}</strong></div>
            </li>
          ))}
        </ul>
        <div className={styles.action}>
          <p className={styles.note}>Estimated monthly prices in USD. Check plan details, billing cycles and final prices at checkout.</p>
          <strong>View GamsGo deals <span aria-hidden="true">→</span></strong>
        </div>
      </a>
    </aside>
  );
}
