// Mock catalogue and original SVG artwork (no external images or APIs)
const ART = {
  headphones:'<path d="M55 115V95a45 45 0 0190 0v20" fill="none" stroke="C" stroke-width="10"/><rect x="42" y="105" width="28" height="48" rx="12" fill="C"/><rect x="130" y="105" width="28" height="48" rx="12" fill="C"/>',
  speaker:'<rect x="55" y="40" width="90" height="120" rx="18" fill="C"/><circle cx="100" cy="72" r="14" fill="#fff"/><circle cx="100" cy="122" r="28" fill="#fff"/><circle cx="100" cy="122" r="12" fill="C"/>',
  watch:'<rect x="80" y="30" width="40" height="140" rx="10" fill="C" opacity=".6"/><circle cx="100" cy="100" r="42" fill="C"/><circle cx="100" cy="100" r="32" fill="#fff"/><path d="M100 80v20l16 10" stroke="C" stroke-width="5" fill="none"/>',
  tee:'<path d="M70 45l-38 25 16 30 17-9v68h70V91l17 9 16-30-38-25c-8 18-52 18-60 0z" fill="C"/>',
  jacket:'<path d="M70 40l-32 22-10 90h25l10-55v68h74V97l10 55h25l-10-90-32-22-30 25z" fill="C"/><path d="M100 68v95" stroke="#fff" stroke-width="4"/>',
  sneaker:'<path d="M30 135V85l30 5 22 25 58 12q32 6 32 22H30z" fill="C"/><rect x="28" y="145" width="146" height="14" rx="7" fill="#222"/><path d="M80 112l14-10M94 118l14-10" stroke="#fff" stroke-width="4"/>',
  backpack:'<path d="M75 55c0-35 50-35 50 0" fill="none" stroke="C" stroke-width="8"/><rect x="52" y="55" width="96" height="112" rx="26" fill="C"/><rect x="68" y="108" width="64" height="42" rx="8" fill="#fff" opacity=".85"/>',
  glasses:'<circle cx="62" cy="105" r="30" fill="C"/><circle cx="138" cy="105" r="30" fill="C"/><path d="M90 100q10-10 20 0M32 100L18 85M168 100l14-15" stroke="C" stroke-width="7" fill="none"/>',
  lamp:'<path d="M70 40h60l25 55H45z" fill="C"/><rect x="95" y="95" width="10" height="60" fill="#555"/><rect x="65" y="155" width="70" height="12" rx="6" fill="C"/>',
  mug:'<rect x="55" y="65" width="75" height="90" rx="12" fill="C"/><path d="M130 85c38 0 38 45 0 45" fill="none" stroke="C" stroke-width="10"/><path d="M75 50q-10-12 0-24M105 50q-10-12 0-24" stroke="#999" stroke-width="5" fill="none"/>',
  plant:'<path d="M100 115C40 100 50 50 55 45c35 10 50 35 45 70zM100 115c0-55 30-75 50-75 8 30-5 65-50 75z" fill="#3f7d55"/><path d="M65 112h70l-10 58H75z" fill="C"/>',
  bottle:'<rect x="85" y="28" width="30" height="22" rx="4" fill="#444"/><rect x="72" y="48" width="56" height="122" rx="20" fill="C"/><rect x="72" y="95" width="56" height="35" fill="#fff" opacity=".8"/>'
};
function art(p, view = 0) {
  const bg = ['#E8F0EB','#F4EBDD','#DCE7E0'][view];
  const move = ['', 'translate(200 0) scale(-1 1)', 'translate(-60 -60) scale(1.6)'][view];
  return `<svg viewBox="0 0 200 200" role="img" aria-label="${p.name}, view ${view + 1}"><rect width="200" height="200" fill="${bg}"/><g transform="${move}">${ART[p.art].replace(/"C"/g, `"${p.color}"`)}</g></svg>`;
}
const P = (id,name,category,price,off,stock,rating,art,color,desc) => ({id,name,category,price,off,stock,rating,art,color,desc});
const PRODUCTS = [
  P(1,'Zen Noise Headphones','Electronics',2999,35,4,4.6,'headphones','#1E4D38','Blocks outside noise. Your inner doubts remain fully audible.'),
  P(2,'Murmur Speaker','Electronics',1799,20,7,4.1,'speaker','#3b3b3b','A compact speaker with rich sound and very strong opinions about volume.'),
  P(3,'Almost-On-Time Watch','Electronics',3499,40,3,3.9,'watch','#8a6d2f','Tells time beautifully, one glance after you needed it.'),
  P(4,'Everyday Confusion Tee','Fashion',699,15,9,4.3,'tee','#2f6b4f','Soft cotton that goes with everything except your expectations.'),
  P(5,'Indecisive Jacket','Fashion',2499,30,2,4.7,'jacket','#5a3d2b','Warm enough for winter, light enough to regret in summer.'),
  P(6,'Backtrack Sneakers','Fashion',3199,25,5,4.4,'sneaker','#b4533c','Cushioned soles designed for walking back to the previous page.'),
  P(7,'Lost & Found Backpack','Accessories',1599,10,6,4.2,'backpack','#1E4D38','Eleven pockets. Your keys are in the twelfth.'),
  P(8,'Glare-Maybe Sunglasses','Accessories',899,50,8,3.8,'glasses','#222222','Classic frames for avoiding eye contact with your own cart.'),
  P(9,'Bottomless Bottle','Accessories',499,5,9,4.0,'bottle','#4a7c68','Keeps drinks cold for hours and decisions pending for days.'),
  P(10,'Moody Desk Lamp','Home',1299,45,4,4.5,'lamp','#C9A24B','Sheds warm light on everything except the discount.'),
  P(11,'Refill Me Mug','Home',349,12,7,4.8,'mug','#9c3d4a','A sturdy ceramic mug for the long road to checkout.'),
  P(12,'Low-Effort Plant','Home',599,18,3,4.9,'plant','#a0603c','A cheerful plant that waits patiently, like your order.')
];
