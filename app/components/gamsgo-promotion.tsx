import styles from "./gamsgo-promotion.module.css";

const offers = [
  ["🤖", "ChatGPT Plus", "$4.77/月"],
  ["🎬", "Netflix 4K", "$3.67/月"],
  ["📺", "YouTube Premium", "$5.67/月"],
  ["🎨", "Claude / Midjourney", "查看优惠套餐"],
];

export default function GamsGoPromotion() {
  return (
    <section lang="zh-CN" data-nosnippet="" className={styles.promo} aria-label="GamsGo · 数字订阅优惠">
      <a className={styles.link} href="https://www.gamsgo.com/share/5zGER" rel="sponsored nofollow noopener noreferrer" target="_blank">
        <div className={styles.label}><span>推广</span> GamsGo · 数字订阅优惠</div>
        <p className={styles.heading}>停止给自动续费送钱！<span>数字订阅“打折大招”来了 🚀</span></p>
        <p className={styles.intro}>AI 效率工具加影音娱乐，月月自动扣款上百刀？试试 GamsGo 订阅拼车，比较常用软件的月费。</p>
        <ul className={styles.offers}>
          {offers.map(([icon, name, price]) => (
            <li key={name}>
              <span aria-hidden="true">{icon}</span>
              <div>{name}<strong>{price}</strong></div>
            </li>
          ))}
        </ul>
        <div className={styles.action}>
          <span>把订阅预算花在刀刃上！实际节省金额取决于原有套餐和订阅组合。</span>
          <strong>查看 GamsGo 订阅优惠 <span aria-hidden="true">→</span></strong>
        </div>
        <p className={styles.note}>推广链接。以上为参考月价，实际套餐内容、订阅周期及价格以 GamsGo 结算页为准。</p>
      </a>
    </section>
  );
}
