/* Every WhatsApp group, one line each.
   To switch a group on: open it in WhatsApp, copy the invite link
   (Group info -> Invite via link -> Copy) and paste it between the quotes
   after url. Strip anything after a "?" - the link works without it.
   A group with an empty url is simply not drawn, and a destination with no
   live group is left out of the page entirely, so nothing ever shows a
   button that leads nowhere. */
window.GROUP_TYPES = [
  {k:"general", he:"למטיילים", en:"for travellers"},
  {k:"women", he:"נשים", en:"women"},
  {k:"families", he:"משפחות", en:"families"},
  {k:"parties", he:"מסיבות", en:"parties"}
];

window.GROUPS = [

  /* --- All of Thailand --- */
  {d:"thailand", t:"general", he:"תאילנד למטיילים", en:"Thailand for travellers", url:""},
  {d:"thailand", t:"women", he:"תאילנד נשים", en:"Thailand women", url:""},
  {d:"thailand", t:"families", he:"תאילנד משפחות", en:"Thailand families", url:""},
  {d:"thailand", t:"parties", he:"תאילנד מסיבות", en:"Thailand parties", url:""},

  /* --- Bangkok --- */
  {d:"bangkok", t:"general", he:"בנגקוק למטיילים", en:"Bangkok for travellers", url:""},
  {d:"bangkok", t:"women", he:"בנגקוק נשים", en:"Bangkok women", url:""},
  {d:"bangkok", t:"families", he:"בנגקוק משפחות", en:"Bangkok families", url:""},
  {d:"bangkok", t:"parties", he:"בנגקוק מסיבות", en:"Bangkok parties", url:""},

  /* --- Chiang Mai --- */
  {d:"chiangmai", t:"general", he:"צ'אנג מאי למטיילים", en:"Chiang Mai for travellers", url:""},
  {d:"chiangmai", t:"women", he:"צ'אנג מאי נשים", en:"Chiang Mai women", url:""},
  {d:"chiangmai", t:"families", he:"צ'אנג מאי משפחות", en:"Chiang Mai families", url:""},
  {d:"chiangmai", t:"parties", he:"צ'אנג מאי מסיבות", en:"Chiang Mai parties", url:""},

  /* --- Pai --- */
  {d:"pai", t:"general", he:"פאי למטיילים", en:"Pai for travellers", url:""},
  {d:"pai", t:"women", he:"פאי נשים", en:"Pai women", url:""},
  {d:"pai", t:"families", he:"פאי משפחות", en:"Pai families", url:""},
  {d:"pai", t:"parties", he:"פאי מסיבות", en:"Pai parties", url:""},

  /* --- Chiang Rai --- */
  {d:"chiangrai", t:"general", he:"צ'אנג ראי למטיילים", en:"Chiang Rai for travellers", url:""},
  {d:"chiangrai", t:"women", he:"צ'אנג ראי נשים", en:"Chiang Rai women", url:""},
  {d:"chiangrai", t:"families", he:"צ'אנג ראי משפחות", en:"Chiang Rai families", url:""},
  {d:"chiangrai", t:"parties", he:"צ'אנג ראי מסיבות", en:"Chiang Rai parties", url:""},

  /* --- Koh Phangan --- */
  {d:"phangan", t:"general", he:"קופנגן למטיילים", en:"Koh Phangan for travellers", url:"https://chat.whatsapp.com/EblPut37qLM9HRuSK6l0fC"},
  {d:"phangan", t:"women", he:"קופנגן נשים", en:"Koh Phangan women", url:""},
  {d:"phangan", t:"families", he:"קופנגן משפחות", en:"Koh Phangan families", url:""},
  {d:"phangan", t:"parties", he:"קופנגן מסיבות", en:"Koh Phangan parties", url:""},

  /* --- Koh Samui --- */
  {d:"samui", t:"general", he:"קוסמוי למטיילים", en:"Koh Samui for travellers", url:""},
  {d:"samui", t:"women", he:"קוסמוי נשים", en:"Koh Samui women", url:""},
  {d:"samui", t:"families", he:"קוסמוי משפחות", en:"Koh Samui families", url:""},
  {d:"samui", t:"parties", he:"קוסמוי מסיבות", en:"Koh Samui parties", url:""},

  /* --- Koh Tao --- */
  {d:"kohtao", t:"general", he:"קו טאו למטיילים", en:"Koh Tao for travellers", url:""},
  {d:"kohtao", t:"women", he:"קו טאו נשים", en:"Koh Tao women", url:""},
  {d:"kohtao", t:"families", he:"קו טאו משפחות", en:"Koh Tao families", url:""},
  {d:"kohtao", t:"parties", he:"קו טאו מסיבות", en:"Koh Tao parties", url:""},

  /* --- Koh Chang --- */
  {d:"kohchang", t:"general", he:"קו צ'אנג למטיילים", en:"Koh Chang for travellers", url:""},
  {d:"kohchang", t:"women", he:"קו צ'אנג נשים", en:"Koh Chang women", url:""},
  {d:"kohchang", t:"families", he:"קו צ'אנג משפחות", en:"Koh Chang families", url:""},
  {d:"kohchang", t:"parties", he:"קו צ'אנג מסיבות", en:"Koh Chang parties", url:""},

  /* --- Krabi --- */
  {d:"krabi", t:"general", he:"קראבי למטיילים", en:"Krabi for travellers", url:""},
  {d:"krabi", t:"women", he:"קראבי נשים", en:"Krabi women", url:""},
  {d:"krabi", t:"families", he:"קראבי משפחות", en:"Krabi families", url:""},
  {d:"krabi", t:"parties", he:"קראבי מסיבות", en:"Krabi parties", url:""},

  /* --- Koh Phi Phi --- */
  {d:"phiphi", t:"general", he:"קופיפי למטיילים", en:"Koh Phi Phi for travellers", url:""},
  {d:"phiphi", t:"women", he:"קופיפי נשים", en:"Koh Phi Phi women", url:""},
  {d:"phiphi", t:"families", he:"קופיפי משפחות", en:"Koh Phi Phi families", url:""},
  {d:"phiphi", t:"parties", he:"קופיפי מסיבות", en:"Koh Phi Phi parties", url:""},

  /* --- Koh Lanta --- */
  {d:"kohlanta", t:"general", he:"קו לנטה למטיילים", en:"Koh Lanta for travellers", url:""},
  {d:"kohlanta", t:"women", he:"קו לנטה נשים", en:"Koh Lanta women", url:""},
  {d:"kohlanta", t:"families", he:"קו לנטה משפחות", en:"Koh Lanta families", url:""},
  {d:"kohlanta", t:"parties", he:"קו לנטה מסיבות", en:"Koh Lanta parties", url:""},

  /* --- Phuket --- */
  {d:"phuket", t:"general", he:"פוקט למטיילים", en:"Phuket for travellers", url:""},
  {d:"phuket", t:"women", he:"פוקט נשים", en:"Phuket women", url:""},
  {d:"phuket", t:"families", he:"פוקט משפחות", en:"Phuket families", url:""},
  {d:"phuket", t:"parties", he:"פוקט מסיבות", en:"Phuket parties", url:""}
];

window.GROUP_DESTS = [
  {id:"thailand", he:"כל תאילנד", en:"All of Thailand"},
  {id:"bangkok", he:"בנגקוק", en:"Bangkok"},
  {id:"chiangmai", he:"צ'אנג מאי", en:"Chiang Mai"},
  {id:"pai", he:"פאי", en:"Pai"},
  {id:"chiangrai", he:"צ'אנג ראי", en:"Chiang Rai"},
  {id:"phangan", he:"קופנגן", en:"Koh Phangan"},
  {id:"samui", he:"קוסמוי", en:"Koh Samui"},
  {id:"kohtao", he:"קו טאו", en:"Koh Tao"},
  {id:"kohchang", he:"קו צ'אנג", en:"Koh Chang"},
  {id:"krabi", he:"קראבי", en:"Krabi"},
  {id:"phiphi", he:"קופיפי", en:"Koh Phi Phi"},
  {id:"kohlanta", he:"קו לנטה", en:"Koh Lanta"},
  {id:"phuket", he:"פוקט", en:"Phuket"}
];
