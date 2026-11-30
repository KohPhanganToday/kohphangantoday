/* Every WhatsApp group the site plans to have, one line each.
   A group with a url is drawn as a live button. A group with an empty url is
   still drawn, greyed out and labelled as not open yet, so the whole shape of
   the thing is visible without a dead button pretending to work.

   To switch one on: open the group in WhatsApp, Group info -> Invite via link
   -> Copy, and paste it between the quotes after url. Drop anything after a
   "?" - the link works without it. */
window.GROUP_TYPES = [
  {k:"general", g:"💬", he:"למטיילים", en:"For travellers"},
  {k:"women", g:"👯", he:"נשים", en:"Women"},
  {k:"families", g:"👨‍👩‍👧", he:"משפחות", en:"Families"},
  {k:"parties", g:"🎉", he:"מסיבות", en:"Parties"},
  {k:"food", g:"🍽️", he:"מסעדות ואוכל כשר", en:"Restaurants and kosher food"}
];

window.GROUPS = [

  /* --- All of Thailand --- */
  {d:"thailand", t:"general", he:"כל תאילנד · למטיילים", en:"All of Thailand · For travellers", url:""},
  {d:"thailand", t:"women", he:"כל תאילנד · נשים", en:"All of Thailand · Women", url:""},
  {d:"thailand", t:"families", he:"כל תאילנד · משפחות", en:"All of Thailand · Families", url:""},
  {d:"thailand", t:"parties", he:"כל תאילנד · מסיבות", en:"All of Thailand · Parties", url:""},
  {d:"thailand", t:"food", he:"כל תאילנד · מסעדות ואוכל כשר", en:"All of Thailand · Restaurants and kosher food", url:""},

  /* --- Bangkok --- */
  {d:"bangkok", t:"general", he:"בנגקוק · למטיילים", en:"Bangkok · For travellers", url:""},
  {d:"bangkok", t:"women", he:"בנגקוק · נשים", en:"Bangkok · Women", url:""},
  {d:"bangkok", t:"families", he:"בנגקוק · משפחות", en:"Bangkok · Families", url:""},
  {d:"bangkok", t:"parties", he:"בנגקוק · מסיבות", en:"Bangkok · Parties", url:""},
  {d:"bangkok", t:"food", he:"בנגקוק · מסעדות ואוכל כשר", en:"Bangkok · Restaurants and kosher food", url:""},

  /* --- Chiang Mai --- */
  {d:"chiangmai", t:"general", he:"צ'אנג מאי · למטיילים", en:"Chiang Mai · For travellers", url:""},
  {d:"chiangmai", t:"women", he:"צ'אנג מאי · נשים", en:"Chiang Mai · Women", url:""},
  {d:"chiangmai", t:"families", he:"צ'אנג מאי · משפחות", en:"Chiang Mai · Families", url:""},
  {d:"chiangmai", t:"parties", he:"צ'אנג מאי · מסיבות", en:"Chiang Mai · Parties", url:""},
  {d:"chiangmai", t:"food", he:"צ'אנג מאי · מסעדות ואוכל כשר", en:"Chiang Mai · Restaurants and kosher food", url:""},

  /* --- Pai --- */
  {d:"pai", t:"general", he:"פאי · למטיילים", en:"Pai · For travellers", url:""},
  {d:"pai", t:"women", he:"פאי · נשים", en:"Pai · Women", url:""},
  {d:"pai", t:"families", he:"פאי · משפחות", en:"Pai · Families", url:""},
  {d:"pai", t:"parties", he:"פאי · מסיבות", en:"Pai · Parties", url:""},
  {d:"pai", t:"food", he:"פאי · מסעדות ואוכל כשר", en:"Pai · Restaurants and kosher food", url:""},

  /* --- Chiang Rai --- */
  {d:"chiangrai", t:"general", he:"צ'אנג ראי · למטיילים", en:"Chiang Rai · For travellers", url:""},
  {d:"chiangrai", t:"women", he:"צ'אנג ראי · נשים", en:"Chiang Rai · Women", url:""},
  {d:"chiangrai", t:"families", he:"צ'אנג ראי · משפחות", en:"Chiang Rai · Families", url:""},
  {d:"chiangrai", t:"parties", he:"צ'אנג ראי · מסיבות", en:"Chiang Rai · Parties", url:""},
  {d:"chiangrai", t:"food", he:"צ'אנג ראי · מסעדות ואוכל כשר", en:"Chiang Rai · Restaurants and kosher food", url:""},

  /* --- Koh Phangan --- */
  {d:"phangan", t:"general", he:"קופנגן · למטיילים", en:"Koh Phangan · For travellers", url:"https://chat.whatsapp.com/EblPut37qLM9HRuSK6l0fC"},
  {d:"phangan", t:"women", he:"קופנגן · נשים", en:"Koh Phangan · Women", url:""},
  {d:"phangan", t:"families", he:"קופנגן · משפחות", en:"Koh Phangan · Families", url:""},
  {d:"phangan", t:"parties", he:"קופנגן · מסיבות", en:"Koh Phangan · Parties", url:""},
  {d:"phangan", t:"food", he:"קופנגן · מסעדות ואוכל כשר", en:"Koh Phangan · Restaurants and kosher food", url:""},

  /* --- Koh Samui --- */
  {d:"samui", t:"general", he:"קוסמוי · למטיילים", en:"Koh Samui · For travellers", url:""},
  {d:"samui", t:"women", he:"קוסמוי · נשים", en:"Koh Samui · Women", url:""},
  {d:"samui", t:"families", he:"קוסמוי · משפחות", en:"Koh Samui · Families", url:""},
  {d:"samui", t:"parties", he:"קוסמוי · מסיבות", en:"Koh Samui · Parties", url:""},
  {d:"samui", t:"food", he:"קוסמוי · מסעדות ואוכל כשר", en:"Koh Samui · Restaurants and kosher food", url:""},

  /* --- Koh Tao --- */
  {d:"kohtao", t:"general", he:"קו טאו · למטיילים", en:"Koh Tao · For travellers", url:""},
  {d:"kohtao", t:"women", he:"קו טאו · נשים", en:"Koh Tao · Women", url:""},
  {d:"kohtao", t:"families", he:"קו טאו · משפחות", en:"Koh Tao · Families", url:""},
  {d:"kohtao", t:"parties", he:"קו טאו · מסיבות", en:"Koh Tao · Parties", url:""},
  {d:"kohtao", t:"food", he:"קו טאו · מסעדות ואוכל כשר", en:"Koh Tao · Restaurants and kosher food", url:""},

  /* --- Koh Chang --- */
  {d:"kohchang", t:"general", he:"קו צ'אנג · למטיילים", en:"Koh Chang · For travellers", url:""},
  {d:"kohchang", t:"women", he:"קו צ'אנג · נשים", en:"Koh Chang · Women", url:""},
  {d:"kohchang", t:"families", he:"קו צ'אנג · משפחות", en:"Koh Chang · Families", url:""},
  {d:"kohchang", t:"parties", he:"קו צ'אנג · מסיבות", en:"Koh Chang · Parties", url:""},
  {d:"kohchang", t:"food", he:"קו צ'אנג · מסעדות ואוכל כשר", en:"Koh Chang · Restaurants and kosher food", url:""},

  /* --- Krabi --- */
  {d:"krabi", t:"general", he:"קראבי · למטיילים", en:"Krabi · For travellers", url:""},
  {d:"krabi", t:"women", he:"קראבי · נשים", en:"Krabi · Women", url:""},
  {d:"krabi", t:"families", he:"קראבי · משפחות", en:"Krabi · Families", url:""},
  {d:"krabi", t:"parties", he:"קראבי · מסיבות", en:"Krabi · Parties", url:""},
  {d:"krabi", t:"food", he:"קראבי · מסעדות ואוכל כשר", en:"Krabi · Restaurants and kosher food", url:""},

  /* --- Koh Phi Phi --- */
  {d:"phiphi", t:"general", he:"קופיפי · למטיילים", en:"Koh Phi Phi · For travellers", url:""},
  {d:"phiphi", t:"women", he:"קופיפי · נשים", en:"Koh Phi Phi · Women", url:""},
  {d:"phiphi", t:"families", he:"קופיפי · משפחות", en:"Koh Phi Phi · Families", url:""},
  {d:"phiphi", t:"parties", he:"קופיפי · מסיבות", en:"Koh Phi Phi · Parties", url:""},
  {d:"phiphi", t:"food", he:"קופיפי · מסעדות ואוכל כשר", en:"Koh Phi Phi · Restaurants and kosher food", url:""},

  /* --- Koh Lanta --- */
  {d:"kohlanta", t:"general", he:"קו לנטה · למטיילים", en:"Koh Lanta · For travellers", url:""},
  {d:"kohlanta", t:"women", he:"קו לנטה · נשים", en:"Koh Lanta · Women", url:""},
  {d:"kohlanta", t:"families", he:"קו לנטה · משפחות", en:"Koh Lanta · Families", url:""},
  {d:"kohlanta", t:"parties", he:"קו לנטה · מסיבות", en:"Koh Lanta · Parties", url:""},
  {d:"kohlanta", t:"food", he:"קו לנטה · מסעדות ואוכל כשר", en:"Koh Lanta · Restaurants and kosher food", url:""},

  /* --- Phuket --- */
  {d:"phuket", t:"general", he:"פוקט · למטיילים", en:"Phuket · For travellers", url:""},
  {d:"phuket", t:"women", he:"פוקט · נשים", en:"Phuket · Women", url:""},
  {d:"phuket", t:"families", he:"פוקט · משפחות", en:"Phuket · Families", url:""},
  {d:"phuket", t:"parties", he:"פוקט · מסיבות", en:"Phuket · Parties", url:""},
  {d:"phuket", t:"food", he:"פוקט · מסעדות ואוכל כשר", en:"Phuket · Restaurants and kosher food", url:""}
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
