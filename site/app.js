const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[char]));
const digitsForTel = value => String(value || "").replace(/[^+\d]/g, "");
const phoneLink = (phone, fallback = "[Enter phone number]") => {
  const display = phone?.display || fallback;
  const tel = phone?.tel || digitsForTel(display);
  return tel ? `<a href="tel:${escapeHTML(tel)}">${escapeHTML(display)}</a>` : `<span class="empty-value">${escapeHTML(display)}</span>`;
};
const contactRows = contacts => contacts.map(contact => `<div class="contact-row"><span class="contact-number">${String(contact.number).padStart(2,"0")}</span><div class="contact-who"><strong>${escapeHTML(contact.name || "[Name]")}</strong><span>${escapeHTML(contact.relation || "[Relationship]")}</span></div>${phoneLink({display:contact.phone,tel:contact.tel},"[Phone number]")}</div>`).join("");
const qrImage = alt => `<img class="qr-image" src="./qr-${alt}.png" alt="QR code linking to the emergency information page">`;
const card = (profile, bike = null) => {
  const isBike = Boolean(bike);
  const cardContacts = isBike ? (bike.emergencyContacts || profile.emergencyContacts) : profile.emergencyContacts;
  const firstContact = cardContacts?.[0] || {number:1,name:"",relation:"",phone:"",tel:""};
  const cardPhone = isBike && (bike.phone?.display || bike.phone?.tel) ? bike.phone : profile.phone;
  const title = isBike ? "Rangaraju" : profile.name;
  const label = isBike ? "BIKE EMERGENCY" : "IN CASE OF EMERGENCY";
  const action = isBike ? "Bike issue? Please scan and contact Rangaraju" : "Please scan the QR and contact";
  const id = isBike ? "bike-card" : `${profile.id}-card`;
  return `<article class="id-card ${isBike ? "bike-card" : "person-card"}" id="${id}">
    <div class="card-top"><span>${label}</span><span class="card-mark">ICE</span></div>
    <p class="scan-instruction">${action}</p>
    <div class="front-main">
      ${profile.photo ? `<img class="photo-slot" src="${escapeHTML(profile.photo)}" alt="${escapeHTML(title)} profile photo">` : `<div class="photo-slot photo-empty" role="img" aria-label="Photo placeholder"><span>ADD PHOTO</span></div>`}
      <div class="identity-details"><p class="eyebrow">${isBike ? "RIDER / OWNER" : "CARDHOLDER"}</p><h2>${escapeHTML(title)}</h2>${isBike && (bike.makeModel || bike.registration) ? `<p class="bike-meta">${escapeHTML([bike.makeModel,bike.registration].filter(Boolean).join(" · "))}</p>` : ""}<p class="field-label">PHONE NUMBER</p><p class="field-value">${phoneLink(cardPhone)}</p></div>
      ${qrImage(isBike ? "bike" : profile.id)}
    </div>
    <div class="front-contact"><span class="contact-chip">EC 01</span><div><strong>${escapeHTML(firstContact.name || "[Emergency contact name]")}</strong><span>${escapeHTML(firstContact.relation || "[Relationship]")}</span></div>${phoneLink({display:firstContact.phone,tel:firstContact.tel},"[Contact number]")}</div>
    <button class="print-button" type="button" data-print="${isBike ? "bike" : profile.id}">Print ${isBike ? "bike sticker" : `${escapeHTML(profile.name)} card`}</button>
  </article>`;
};
const documentList = docs => docs.length ? `<div class="document-grid">${docs.map(doc => doc.file ? `<a class="document-link" href="${escapeHTML(doc.file)}" target="_blank" rel="noopener"><span class="doc-type">${escapeHTML(doc.type || "FILE")}</span><span class="doc-copy"><strong>${escapeHTML(doc.title)}</strong><small>${escapeHTML(doc.category || "Document")}</small></span><span class="doc-open" aria-hidden="true">↗</span></a>` : `<div class="document-link unavailable"><span class="doc-type">${escapeHTML(doc.type || "FILE")}</span><span class="doc-copy"><strong>${escapeHTML(doc.title)}</strong><small>${escapeHTML(doc.category || "Document")} · file not found yet</small></span></div>`).join("")}</div>` : `<p class="empty-value">No documents added.</p>`;
const detailPanel = profile => `<section class="detail-panel" id="${escapeHTML(profile.id)}-details"><div class="detail-head">${profile.photo ? `<img src="${escapeHTML(profile.photo)}" alt="" class="detail-photo">` : ""}<div><p class="eyebrow">EMERGENCY PROFILE</p><h3>${escapeHTML(profile.name)}</h3><p class="detail-phone">${phoneLink(profile.phone)}</p></div></div><div class="detail-columns"><div><h4>Emergency contacts</h4><div class="contact-list">${contactRows(profile.emergencyContacts || [])}</div></div><div><h4>Documents</h4>${documentList(profile.documents || [])}</div></div></section>`;
const bikePanel = (bike, owner) => { const phone = (bike.phone?.display || bike.phone?.tel) ? bike.phone : owner.phone; return `<section class="detail-panel bike-details" id="bike-details"><div class="detail-head"><div class="bike-icon" aria-hidden="true">02</div><div><p class="eyebrow">MOTORCYCLE EMERGENCY DETAILS</p><h3>${escapeHTML(owner.name)}'s motorcycle</h3><p class="detail-phone">${escapeHTML([bike.makeModel,bike.registration].filter(Boolean).join(" · ") || "[Enter bike model and registration]")}</p><p class="detail-phone">${phoneLink(phone)}</p></div></div><div class="detail-columns"><div><h4>Bike emergency contacts</h4><div class="contact-list">${contactRows(bike.emergencyContacts || owner.emergencyContacts || [])}</div></div><div><h4>Bike documents</h4>${documentList(bike.documents || [])}</div></div></section>`; };
function printCard(key) {
  document.body.dataset.printCard = key;
  window.print();
}
window.addEventListener("afterprint", () => delete document.body.dataset.printCard);
document.addEventListener("click", event => {
  const button = event.target.closest("[data-print]");
  if (button) printCard(button.dataset.print);
});
fetch("./data/emergency.json", {cache:"no-store"})
  .then(response => { if (!response.ok) throw new Error("Could not load emergency.json"); return response.json(); })
  .then(data => {
    document.title = data.siteTitle || "In Case of Emergency";
    const profiles = data.profiles || [];
    const owner = profiles.find(profile => profile.id === data.bike?.ownerProfileId) || profiles[0];
    document.querySelector("#cards").innerHTML = profiles.map(profile => card(profile)).join("") + (data.bike && owner ? card(owner, data.bike) : "");
    document.querySelector("#details").innerHTML = profiles.map(detailPanel).join("") + (data.bike && owner ? bikePanel(data.bike, owner) : "");
    const urgent = data.emergencyNumber;
    if (urgent?.display && urgent?.tel) {
      const link = document.querySelector(".urgent a");
      link.href = `tel:${digitsForTel(urgent.tel)}`;
      link.textContent = urgent.display;
    }
  })
  .catch(() => { document.querySelector("#cards").innerHTML=""; document.querySelector("#details").innerHTML=""; document.querySelector("#error").hidden=false; });
