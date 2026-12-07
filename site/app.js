const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[char]));
const digitsForTel = value => String(value || "").replace(/[^+\d]/g, "");
const phoneLink = (phone, fallback = "[Enter phone number]") => {
  const display = phone?.display || fallback;
  const tel = phone?.tel || digitsForTel(display);
  return tel ? `<a href="tel:${escapeHTML(tel)}">${escapeHTML(display)}</a>` : `<span class="empty-value">${escapeHTML(display)}</span>`;
};
const contactRows = contacts => contacts.map(contact => `<div class="contact-row"><span class="contact-number">${String(contact.number).padStart(2,"0")}</span><div class="contact-who"><strong>${escapeHTML(contact.name || "[Name]")}</strong><span>${escapeHTML(contact.relation || "[Relationship]")}</span></div>${phoneLink({display:contact.phone,tel:contact.tel},"[Phone number]")}</div>`).join("");
const qrImage = (id, name, isBike = false) => `<img class="qr-image" src="./qr-${id}.png" alt="QR code that opens ${escapeHTML(isBike ? "bike details" : `${name}'s emergency profile`)}">`;
const card = (profile, bike = null) => {
  const isBike = Boolean(bike);
  const cardContacts = isBike ? (bike.emergencyContacts || profile.emergencyContacts) : profile.emergencyContacts;
  const ownerContact = isBike ? (bike.ownerContact || {name:"Rangaraju",phone:"+919154644777",label:"OWNER PHONE NUMBER"}) : null;
  const firstContact = cardContacts?.[0] || {number:1,name:"",relation:"",phone:"",tel:""};
  const cardPhone = isBike && (bike.phone?.display || bike.phone?.tel) ? bike.phone : profile.phone;
  const title = profile.name;
  const label = isBike ? "BIKE EMERGENCY CARD" : "IN CASE OF EMERGENCY";
  const action = isBike ? `IN CASE OF EMERGENCY • CALL ${ownerContact.name || "RANGARAJU"}` : "Please scan the QR and contact";
  const id = isBike ? "bike-card" : `${profile.id}-card`;
  return `<div class="card-item ${isBike ? "bike-card-item" : "person-card-item"}" id="${id}-item"><article class="id-card ${isBike ? "bike-card" : "person-card"}" id="${id}">
    <div class="card-top"><span>${isBike ? "MOTORCYCLE EMERGENCY" : "PERSONAL EMERGENCY ID"}</span>${!isBike ? `<span class="card-mark">ICE</span>` : ""}</div>
    ${isBike ? `<div class="bike-sticker-body"><div class="bike-owner-contact"><strong class="bike-scan-heading">IN CASE OF EMERGENCY<br>PLEASE SCAN</strong><span>OWNER PHONE NUMBER</span><strong>${escapeHTML(ownerContact.name || "Rangaraju")}</strong>${phoneLink({display:ownerContact.phone,tel:ownerContact.tel},"[Phone number]")}</div><div class="qr-wrap">${qrImage("bike", title, true)}</div></div>` : `<p class="scan-instruction">${action}</p><div class="portrait-photo-wrap">${profile.photo ? `<img class="photo-slot" src="${escapeHTML(profile.photo)}" alt="${escapeHTML(title)} profile photo">` : `<div class="photo-slot photo-empty" role="img" aria-label="Photo placeholder"><span>ADD PHOTO</span></div>`}</div><div class="identity-details"><p class="eyebrow">CARDHOLDER</p><h2>${escapeHTML(title)}</h2><p class="field-label">PHONE NUMBER</p><p class="field-value">${phoneLink(cardPhone)}</p></div><div class="qr-wrap">${qrImage(profile.id, title)}<p>SCAN TO OPEN ${escapeHTML(title.toUpperCase())}'S PROFILE</p></div><div class="front-contact"><span class="contact-chip">01</span><div><strong>${escapeHTML(firstContact.name || "[Emergency contact name]")}</strong><span>${escapeHTML(firstContact.relation || "[Relationship]")}</span></div>${phoneLink({display:firstContact.phone,tel:firstContact.tel},"[Contact number]")}</div><div class="card-footer">IN CASE OF EMERGENCY <span>SCAN • CALL • HELP</span></div>`}
  </article><div class="card-actions"><button class="print-button" type="button" data-download="${isBike ? "bike" : profile.id}">Save card image</button><button class="print-button" type="button" data-print="${isBike ? "bike" : profile.id}">Print</button></div></div>`;
};
const documentList = docs => docs.length ? `<div class="document-grid">${docs.map(doc => doc.file ? `<a class="document-link" href="${escapeHTML(doc.file)}" target="_blank" rel="noopener"><span class="doc-type">${escapeHTML(doc.type || "FILE")}</span><span class="doc-copy"><strong>${escapeHTML(doc.title)}</strong><small>${escapeHTML(doc.category || "Document")}</small></span><span class="doc-open" aria-hidden="true">↗</span></a>` : `<div class="document-link unavailable"><span class="doc-type">${escapeHTML(doc.type || "FILE")}</span><span class="doc-copy"><strong>${escapeHTML(doc.title)}</strong><small>${escapeHTML(doc.category || "Document")} · file not found yet</small></span></div>`).join("")}</div>` : `<p class="empty-value">No documents added.</p>`;
const detailPanel = profile => `<section class="detail-panel" id="${escapeHTML(profile.id)}-details"><div class="detail-head">${profile.photo ? `<img src="${escapeHTML(profile.photo)}" alt="" class="detail-photo">` : ""}<div><p class="eyebrow">EMERGENCY PROFILE</p><h3>${escapeHTML(profile.name)}</h3><p class="detail-phone">${phoneLink(profile.phone)}</p></div></div><div class="detail-columns"><div><h4>Emergency contacts</h4><div class="contact-list">${contactRows(profile.emergencyContacts || [])}</div></div><div><h4>Documents</h4>${documentList(profile.documents || [])}</div></div></section>`;
const bikePanel = (bike, owner) => { const phone = (bike.phone?.display || bike.phone?.tel) ? bike.phone : owner.phone; return `<section class="detail-panel bike-details" id="bike-details"><div class="detail-head"><div class="bike-icon" aria-hidden="true">02</div><div><p class="eyebrow">MOTORCYCLE EMERGENCY DETAILS</p><h3>${escapeHTML(owner.name)}'s motorcycle</h3><p class="detail-phone">${escapeHTML([bike.makeModel,bike.registration].filter(Boolean).join(" · ") || "[Enter bike model and registration]")}</p><p class="detail-phone">${phoneLink(phone)}</p></div></div><div class="detail-columns"><div><h4>Bike emergency contacts</h4><div class="contact-list">${contactRows(bike.emergencyContacts || owner.emergencyContacts || [])}</div></div><div><h4>Bike documents</h4>${documentList(bike.documents || [])}</div></div></section>`; };
function printCard(key) {
  document.body.dataset.printCard = key;
  window.print();
}
const loadImage = src => new Promise((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = src; });
const drawWrapped = (ctx, text, x, y, maxWidth, lineHeight, maxLines = 2) => {
  const words = String(text || "").split(/\s+/); let line = "", lines = [];
  for (const word of words) { const next = line ? `${line} ${word}` : word; if (ctx.measureText(next).width > maxWidth && line) { lines.push(line); line = word; } else line = next; }
  if (line) lines.push(line);
  if (lines.length > maxLines) { lines = lines.slice(0, maxLines); let last = lines[maxLines - 1]; while (ctx.measureText(`${last}…`).width > maxWidth && last.length) last = last.slice(0,-1); lines[maxLines - 1] = `${last}…`; }
  lines.forEach((part,index) => ctx.fillText(part,x,y+index*lineHeight));
  return lines.length;
};
async function downloadBikeStickerImage(data) {
  const owner=data.bike.ownerContact||{name:"Rangaraju",phone:"+919154644777"};
  const qr=await loadImage("./qr-bike.png");
  const canvas=document.createElement("canvas"),width=856,height=340;
  canvas.width=1011;canvas.height=402;
  const ctx=canvas.getContext("2d");ctx.scale(canvas.width/width,canvas.height/height);
  const roundRect=(x,y,w,h,r)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);};
  ctx.fillStyle="#fbfaf5";roundRect(0,0,width,height,26);ctx.fill();
  ctx.save();roundRect(0,0,width,height,26);ctx.clip();
  const wash=ctx.createLinearGradient(0,0,width,height);wash.addColorStop(0,"#fffefa");wash.addColorStop(1,"#edf2e9");ctx.fillStyle=wash;ctx.fillRect(0,0,width,height);
  ctx.fillStyle="#173f33";ctx.fillRect(0,0,width,12);
  ctx.textAlign="left";ctx.fillStyle="#b75430";ctx.font="900 27px system-ui";ctx.fillText("IN CASE OF EMERGENCY",42,74);
  ctx.fillStyle="#8e432f";ctx.font="900 27px system-ui";ctx.fillText("PLEASE SCAN",42,108);
  ctx.fillStyle="#8c563a";ctx.font="800 14px system-ui";ctx.fillText("OWNER PHONE NUMBER",48,171);
  ctx.fillStyle="#18392e";ctx.font="500 47px Georgia";ctx.fillText(owner.name||"Rangaraju",48,222);
  ctx.fillStyle="#173f33";ctx.font="800 31px system-ui";ctx.fillText(owner.phone||"+919154644777",48,271);
  ctx.fillStyle="#fff";roundRect(518,10,328,320,17);ctx.fill();ctx.strokeStyle="#c7aa60";ctx.lineWidth=3;ctx.stroke();
  ctx.imageSmoothingEnabled=false;ctx.drawImage(qr,527,19,310,310);ctx.imageSmoothingEnabled=true;
  ctx.fillStyle="#d3c486";ctx.fillRect(0,height-9,width,9);ctx.restore();
  canvas.toBlob(async blob=>{if(!blob){alert("Could not create the bike card image. Try again.");return;}const png=await addPngPrintDensity(blob,300);const a=document.createElement("a");a.href=URL.createObjectURL(png);a.download="bike-emergency-sticker.png";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);},"image/png");
}
async function downloadCardImage(key) {
  const data = window.emergencyData;
  if (key === "bike") return downloadBikeStickerImage(data);
  const profile = data.profiles.find(item => item.id === key) || data.profiles.find(item => item.id === data.bike.ownerProfileId);
  const isBike = key === "bike", bike = isBike ? data.bike : null;
  const contacts = isBike ? (bike.emergencyContacts || profile.emergencyContacts) : profile.emergencyContacts;
  const contact = contacts?.[0] || {};
  const ownerContact = bike?.ownerContact || {name:"Rangaraju",phone:"+919154644777"};
  const phone = isBike && (bike.phone?.display || bike.phone?.tel) ? bike.phone : profile.phone;
  const cardName = isBike ? "Rangaraju" : profile.name;
  const qrPath = `./qr-${isBike ? "bike" : profile.id}.png`;
  const canvas = document.createElement("canvas"), width = 540, height = 856;
  canvas.width = 638; canvas.height = 1011;
  const ctx = canvas.getContext("2d"); ctx.scale(canvas.width/width,canvas.height/height);
  const roundRect = (x,y,w,h,r) => { ctx.beginPath(); ctx.roundRect(x,y,w,h,r); };
  ctx.fillStyle="#fbfaf5"; roundRect(0,0,width,height,32); ctx.fill();
  ctx.save(); roundRect(0,0,width,height,32); ctx.clip();
  const wash=ctx.createLinearGradient(0,0,width,height); wash.addColorStop(0,"#fffefa"); wash.addColorStop(1,"#edf2e9"); ctx.fillStyle=wash; ctx.fillRect(0,0,width,height);
  ctx.fillStyle="#173f33"; ctx.fillRect(0,0,width,15);
  ctx.fillStyle="#173f33"; ctx.font="800 17px system-ui"; ctx.textAlign="left"; ctx.fillText(isBike?"MOTORCYCLE EMERGENCY ID":"PERSONAL EMERGENCY ID",36,58);
  ctx.beginPath(); ctx.arc(466,53,25,0,Math.PI*2); ctx.fillStyle="#f8f1d9"; ctx.fill(); ctx.strokeStyle="#c7aa60"; ctx.lineWidth=2; ctx.stroke();
  ctx.fillStyle="#604c20"; ctx.textAlign="center"; ctx.font="700 15px Georgia"; ctx.fillText("ICE",466,58);
  ctx.textAlign="center"; ctx.fillStyle=isBike?"#8e432f":"#173f33"; roundRect(36,84,468,37,10); ctx.fill();
  ctx.fillStyle="#fff"; ctx.font="800 14px system-ui"; ctx.fillText(isBike?`IN CASE OF EMERGENCY • CALL ${ownerContact.name||"RANGARAJU"}`:"IN CASE OF EMERGENCY • PLEASE SCAN",270,108);
  if(isBike){
    ctx.fillStyle="#7c8a80"; ctx.font="800 13px system-ui"; ctx.fillText("MOTORCYCLE",270,166);
    ctx.fillStyle="#18392e"; ctx.font="500 30px Georgia"; drawWrapped(ctx,bike.makeModel||"Motorcycle",270,205,460,34,2);
    ctx.fillStyle="#718078"; ctx.font="800 12px system-ui"; ctx.fillText("REGISTRATION NUMBER",270,264);
    ctx.fillStyle="#fffdf7"; roundRect(100,276,340,43,9); ctx.fill(); ctx.strokeStyle="#c7aa60"; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle="#463a20"; ctx.font="800 21px ui-monospace,monospace"; ctx.fillText(bike.registration||"[Registration]",270,304);
  } else {
    const photo=profile.photo?await loadImage(profile.photo).catch(()=>null):null;
    ctx.save(); ctx.beginPath(); ctx.arc(270,210,60,0,Math.PI*2); ctx.clip();
    if(photo){ const s=Math.max(120/photo.width,120/photo.height), w=photo.width*s,h=photo.height*s; ctx.drawImage(photo,270-w/2,210-h/2,w,h); }
    else { ctx.fillStyle="#e5ebe2"; ctx.fillRect(210,150,120,120); ctx.fillStyle="#718078"; ctx.font="700 12px system-ui"; ctx.fillText("ADD PHOTO",270,215); }
    ctx.restore(); ctx.strokeStyle="#c8d2c8"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(270,210,62,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle="#7c8a80"; ctx.font="800 13px system-ui"; ctx.fillText("CARDHOLDER",270,286);
    ctx.fillStyle="#18392e"; ctx.font="500 39px Georgia"; drawWrapped(ctx,cardName,270,330,460,42,1);
    ctx.fillStyle="#718078"; ctx.font="800 12px system-ui"; ctx.fillText("PHONE NUMBER",270,357);
    ctx.fillStyle=phone?.display?"#235a43":"#819087"; ctx.font="700 19px system-ui"; ctx.fillText(phone?.display || "PHONE NUMBER TO BE ADDED",270,383);
  }
  const qr=await loadImage(qrPath); const qrSize=300, qrY=466;
  ctx.fillStyle="#fff"; roundRect((width-qrSize-20)/2,qrY-10,qrSize+20,qrSize+20,14); ctx.fill(); ctx.strokeStyle="#d8dfd5"; ctx.lineWidth=2; ctx.stroke(); ctx.imageSmoothingEnabled=false; ctx.drawImage(qr,(width-qrSize)/2,qrY,qrSize,qrSize); ctx.imageSmoothingEnabled=true;
  ctx.fillStyle="#536a5d"; ctx.font="800 12px system-ui"; ctx.fillText(isBike?"SCAN TO OPEN BIKE DETAILS":`SCAN TO OPEN ${cardName.toUpperCase()}'S PROFILE`,270,qrY+qrSize+27);
  const rowY=414;
  if(isBike){
    ctx.fillStyle="#fff8e7"; roundRect(36,rowY,468,48,10); ctx.fill(); ctx.strokeStyle="#c7aa60"; ctx.lineWidth=2; ctx.stroke();
    ctx.textAlign="left"; ctx.fillStyle="#8c563a"; ctx.font="800 10px system-ui"; ctx.fillText("OWNER PHONE NUMBER",50,rowY+16);
    ctx.fillStyle="#173f33"; ctx.font="800 15px system-ui"; ctx.fillText(ownerContact.name||"Rangaraju",50,rowY+36);
    ctx.textAlign="right"; ctx.fillStyle="#173f33"; ctx.font="800 17px system-ui"; ctx.fillText(ownerContact.phone||"+919154644777",490,rowY+31);
    const contactsY=rowY+56;
    ctx.fillStyle="#fbf7e9"; roundRect(36,contactsY,468,133,10); ctx.fill(); ctx.strokeStyle="#d8c58a"; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle="#173f33"; roundRect(36,contactsY,468,25,10); ctx.fill(); ctx.fillRect(36,contactsY+13,468,12);
    ctx.fillStyle="#fff"; ctx.font="800 12px system-ui"; ctx.fillText("EMERGENCY CONTACTS",270,contactsY+17);
    contacts.slice(0,3).forEach((person,index)=>{
      const y=contactsY+25+index*36;
      if(index){ctx.strokeStyle="#e6ddc0";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(48,y);ctx.lineTo(492,y);ctx.stroke();}
      ctx.fillStyle="#8c563a";ctx.font="800 11px system-ui";ctx.textAlign="left";ctx.fillText(String(person.number).padStart(2,"0"),50,y+22);
      ctx.fillStyle="#173f33";ctx.font="700 15px system-ui";ctx.fillText(person.name||"Emergency contact",82,y+17);
      ctx.fillStyle="#61726b";ctx.font="11px system-ui";ctx.fillText(person.relation||"",82,y+31);
      ctx.textAlign="right";ctx.fillStyle="#235a43";ctx.font="700 12px system-ui";ctx.fillText(person.phone||"",490,y+23);
    });
  } else {
    ctx.strokeStyle="#dce2d9"; ctx.beginPath(); ctx.moveTo(36,rowY); ctx.lineTo(504,rowY); ctx.stroke();
    ctx.fillStyle="#f1ead4"; roundRect(36,rowY+13,39,30,8); ctx.fill(); ctx.fillStyle="#7e6428"; ctx.font="800 13px system-ui"; ctx.fillText("01",55.5,rowY+33);
    ctx.textAlign="left"; ctx.fillStyle="#263e33"; ctx.font="700 17px system-ui"; drawWrapped(ctx,contact.name||"Emergency contact",91,rowY+28,245,20,1);
    ctx.fillStyle="#718078"; ctx.font="13px system-ui"; ctx.fillText(contact.relation||"",91,rowY+47);
    ctx.textAlign="right"; ctx.fillStyle="#235a43"; ctx.font="700 14px system-ui"; ctx.fillText(contact.phone||"",504,rowY+34);
  }
  ctx.fillStyle="#173f33"; ctx.fillRect(0,height-49,width,49); ctx.textAlign="center"; ctx.fillStyle="#f7f1da"; ctx.font="800 13px system-ui"; ctx.fillText("IN CASE OF EMERGENCY",270,height-27); ctx.fillStyle="#d3c486"; ctx.font="700 10px system-ui"; ctx.fillText("SCAN  •  CALL  •  HELP",270,height-11);
  ctx.restore();
  canvas.toBlob(async blob=>{ if(!blob){alert("Could not create the card image. Try again.");return;} const png=await addPngPrintDensity(blob,300); const a=document.createElement("a"); a.href=URL.createObjectURL(png); a.download=`${isBike?"bike-":""}${profile.id}-emergency-card.png`; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); },"image/png");
}
async function addPngPrintDensity(blob,dpi){
  const bytes=new Uint8Array(await blob.arrayBuffer()), header=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength), ihdrEnd=8+12+header.getUint32(8);
  const chunk=new Uint8Array(21), view=new DataView(chunk.buffer), type=[112,72,89,115], pixelsPerMeter=Math.round(dpi/0.0254);
  view.setUint32(0,9); chunk.set(type,4); view.setUint32(8,pixelsPerMeter); view.setUint32(12,pixelsPerMeter); chunk[16]=1;
  let crc=0xffffffff; for(let i=4;i<17;i++){crc^=chunk[i];for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);} view.setUint32(17,(crc^0xffffffff)>>>0);
  return new Blob([bytes.slice(0,ihdrEnd),chunk,bytes.slice(ihdrEnd)],{type:"image/png"});
}
window.addEventListener("afterprint", () => delete document.body.dataset.printCard);
const syncProfileView = () => {
  const anchor = location.hash.slice(1);
  const profileId = {"rangaraju-details":"rangaraju","lekhana-details":"lekhana","bike-details":"bike"}[anchor];
  if (profileId) document.body.dataset.profileView = profileId;
  else delete document.body.dataset.profileView;
  if (anchor) requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({block:"start"}));
};
window.addEventListener("hashchange", syncProfileView);
document.addEventListener("click", event => {
  const button = event.target.closest("[data-print]");
  if (button) printCard(button.dataset.print);
  const download = event.target.closest("[data-download]");
  if(download) downloadCardImage(download.dataset.download).catch(()=>alert("Could not load the photo or QR image. Please reload the page and try again."));
});
fetch("./data/emergency.json", {cache:"no-store"})
  .then(response => { if (!response.ok) throw new Error("Could not load emergency.json"); return response.json(); })
  .then(data => {
    window.emergencyData = data;
    document.title = data.siteTitle || "In Case of Emergency";
    const profiles = data.profiles || [];
    const owner = profiles.find(profile => profile.id === data.bike?.ownerProfileId) || profiles[0];
    document.querySelector("#cards").innerHTML = profiles.map(profile => card(profile)).join("") + (data.bike && owner ? card(owner, data.bike) : "");
    document.querySelector("#details").innerHTML = profiles.map(detailPanel).join("") + (data.bike && owner ? bikePanel(data.bike, owner) : "");
    syncProfileView();
    const urgent = data.emergencyNumber;
    if (urgent?.display && urgent?.tel) {
      const link = document.querySelector(".urgent a");
      link.href = `tel:${digitsForTel(urgent.tel)}`;
      link.textContent = urgent.display;
    }
  })
  .catch(() => { document.querySelector("#cards").innerHTML=""; document.querySelector("#details").innerHTML=""; document.querySelector("#error").hidden=false; });
