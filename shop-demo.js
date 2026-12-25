/* ===== EDIT THIS BLOCK FOR EACH SHOP (everything else updates itself) ===== */
const SHOP = {
  name: "Sri Lakshmi Bakery",                 // demo shop, not a real business
  type: "Bakery & Sweets",
  tagline: "Fresh cakes, puffs and Hyderabadi biscuits, baked every morning in Suchitra.",
  phone: "+910000000000",                     // shop's phone (digits with country code)
  whatsapp: "910000000000",                   // WhatsApp number without +
  whatsappText: "Hi! I saw your website and want to place an order.",
  address: "Suchitra Circle, Quthbullapur, Hyderabad 500067",
  mapQuery: "Suchitra Circle Hyderabad",
  color: "#c2410c",
  itemsTitle: "Popular items",
  items: [
    { name: "Black forest cake (500 g)", price: "₹450", note: "Order 2 hours ahead" },
    { name: "Veg puff", price: "₹25", note: "Fresh at 7 am and 4 pm" },
    { name: "Osmania biscuits (250 g)", price: "₹90", note: "Hyderabad classic" },
    { name: "Custom birthday cakes", price: "from ₹700", note: "Your design, your message" },
  ],
  photos: ["Shop front", "Cake counter", "Fresh puffs", "Birthday cakes"],   // replace with image URLs
  reviews: [
    { text: "Best puffs near Suchitra, always fresh.", by: "Sample review (demo shop)" },
    { text: "Ordered a birthday cake on WhatsApp, delivered on time.", by: "Sample review (demo shop)" },
  ],
  hours: { Mon: "7:00 am - 10:00 pm", Tue: "7:00 am - 10:00 pm", Wed: "7:00 am - 10:00 pm", Thu: "7:00 am - 10:00 pm", Fri: "7:00 am - 10:00 pm", Sat: "7:00 am - 10:30 pm", Sun: "7:00 am - 10:30 pm" },
  open: [7, 22],                              // hours used for the "Open now" badge
};
/* ======================================================================== */
const $ = id => document.getElementById(id);
document.title = `${SHOP.name} | ${SHOP.type}`;
document.querySelector('meta[name=description]').content = SHOP.tagline;
document.documentElement.style.setProperty('--c', SHOP.color);
$('type').textContent = SHOP.type; $('name').textContent = SHOP.name; $('tagline').textContent = SHOP.tagline;
const wa = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(SHOP.whatsappText)}`;
$('waBtn').href = wa; $('waFloat').href = wa; $('callBtn').href = `tel:${SHOP.phone}`;
$('dirBtn').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SHOP.mapQuery)}`;
$('itemsTitle').textContent = SHOP.itemsTitle;
$('items').innerHTML = SHOP.items.map(i => `<div class="card"><b>${i.name}</b><div class="price">${i.price}</div><p>${i.note || ''}</p></div>`).join('');
$('photos').innerHTML = SHOP.photos.map(p => p.startsWith('http') ? `<div style="background-image:url('${p}')"></div>` : `<div>📷 ${p}</div>`).join('');
$('reviews').innerHTML = SHOP.reviews.map(r => `<blockquote>"${r.text}"<span>${r.by}</span></blockquote>`).join('');
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], today = days[new Date().getDay()];
$('hours').innerHTML = Object.entries(SHOP.hours).map(([d, h]) => `<tr class="${d === today ? 'today' : ''}"><td>${d}</td><td>${h}</td></tr>`).join('');
const hr = new Date().getHours(); $('openNow').textContent = hr >= SHOP.open[0] && hr < SHOP.open[1] ? '🟢 Open now' : '🔴 Closed now';
$('address').textContent = SHOP.address;
$('map').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SHOP.mapQuery)}`;
$('foot').innerHTML = `© ${new Date().getFullYear()} ${SHOP.name} · ${SHOP.address}`;
