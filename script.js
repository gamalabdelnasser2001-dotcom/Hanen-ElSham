// ==========================================================================
// HANEN ELSHAM - MODERN CORE INTERACTIVITY ENGINE 🥙✨
// ==========================================================================

// 1. RAW MENU DATA
const categories = [
  {
    id: "shawarma",
    name: "شاورما",
    emoji: "🥙",
    items: [
      { id: "sh1", name: "شاورما فراخ", desc: "ساندوتش شاورما فراخ سوري أصيل", price: 100, sizes: [{label:"سوري",price:100},{label:"فرنساوي",price:115}] },
      { id: "sh2", name: "شاورما فراخ + موتزاريلا", desc: "شاورما فراخ مع جبن موتزاريلا", price: 120, sizes: [{label:"سوري",price:120},{label:"فرنساوي",price:130}] },
      { id: "sh3", name: "شاورما لحمة", desc: "ساندوتش شاورما لحمة طازة", price: 115, sizes: [{label:"سوري",price:115},{label:"فرنساوي",price:125}] },
      { id: "sh4", name: "كايزر شاورما فراخ + موتزاريلا", desc: "شاورما فراخ + موتزاريلا في خبز كايزر", price: 125, sizes: [{label:"سوري",price:125},{label:"فرنساوي",price:135}] },
      { id: "sh5", name: "شاورما ميكس لحمة + فراخ", desc: "خليط شاورما لحمة وفراخ", price: 125, sizes: [{label:"سوري",price:125},{label:"فرنساوي",price:135}] },
      { id: "sh6", name: "شاورما لحمة + فراخ + بطاطس", desc: "ساندوتش شاورما مع بطاطس", price: 125, sizes: [{label:"سوري",price:125},{label:"فرنساوي",price:135}] },
      { id: "sh7", name: "شاورما لحمة + موتزاريلا + بطاطس", desc: "شاورما لحمة مع موتزاريلا وبطاطس", price: 125, sizes: [{label:"سوري",price:125},{label:"فرنساوي",price:135}] },
    ]
  },
  {
    id: "shawarma-wajbat",
    name: "وجبات شاورما",
    emoji: "🍽️",
    items: [
      { id: "sw1", name: "عربي شاورما", desc: "وجبة عربي شاورما مع بطاطس + تومية + عيش", price: 155 },
      { id: "sw2", name: "عربي اكسترا موتزاريلا", desc: "وجبة عربي مع موتزاريلا + بطاطس + تومية + عيش", price: 195 },
      { id: "sw3", name: "عربي دبل (2 ساندوتش)", desc: "2 ساندوتش شاورما مع بطاطس + تومية + عيش", price: 220 },
      { id: "sw4", name: "عربي تريبل (3 ساندوتش)", desc: "3 ساندوتش شاورما مع بطاطس + تومية + عيش", price: 275 },
      { id: "sw5", name: "حنين الشام (4 ساندوتش)", desc: "4 ساندوتش شاورما - حنين الشام", price: 395 },
      { id: "sw6", name: "ماريا شاورما", desc: "وجبة ماريا شاورما", price: 145 },
    ]
  },
  {
    id: "shawarma-kilo",
    name: "شاورما بالكيلو",
    emoji: "⚖️",
    items: [
      { id: "sk1", name: "شاورما فراخ بالكيلو", desc: "ربع = 165 | نص = 310 | كيلو = 600", price: 165, sizes: [{label:"ربع كيلو",price:165},{label:"نص كيلو",price:310},{label:"كيلو",price:600}] },
      { id: "sk2", name: "شاورما لحمة بالكيلو", desc: "ربع = 220 | نص = 415 | كيلو = 825", price: 220, sizes: [{label:"ربع كيلو",price:220},{label:"نص كيلو",price:415},{label:"كيلو",price:825}] },
      { id: "sk3", name: "شاورما فراخ + لحمة ميكس", desc: "مع بطاطس + تومية + كول سلو + مخلل + عيش", price: 165 },
    ]
  },
  {
    id: "fatta-shawarma",
    name: "فتة الشاورما",
    emoji: "🍲",
    items: [
      { id: "fs1", name: "فتة شاورما فراخ", desc: "فتة شاورما فراخ", price: 165 },
      { id: "fs2", name: "فتة شاورما لحمة", desc: "فتة شاورما لحمة", price: 190 },
      { id: "fs3", name: "فتة ميكس فراخ + لحمة", desc: "فتة ميكس فراخ ولحمة", price: 190 },
    ]
  },
  {
    id: "mashawi-kilo",
    name: "مشويات بالكيلو",
    emoji: "🔥",
    items: [
      { id: "mk1", name: "كفتة لحمة", desc: "كفتة لحمة مشوية بالكيلو", price: 190, sizes: [{label:"ربع كيلو",price:190},{label:"نص كيلو",price:365},{label:"كيلو",price:700}] },
      { id: "mk2", name: "كفتة فراخ", desc: "كفتة فراخ مشوية بالكيلو", price: 165, sizes: [{label:"ربع كيلو",price:165},{label:"نص كيلو",price:310},{label:"كيلو",price:600}] },
      { id: "mk3", name: "شيش طاووق", desc: "شيش طاووق مشوي بالكيلو", price: 165, sizes: [{label:"ربع كيلو",price:165},{label:"نص كيلو",price:310},{label:"كيلو",price:600}] },
      { id: "mk4", name: "جوانح فراخ", desc: "جوانح فراخ مشوية بالكيلو", price: 175, sizes: [{label:"ربع كيلو",price:175},{label:"نص كيلو",price:330},{label:"كيلو",price:660}] },
      { id: "mk5", name: "مشاوي مشكل", desc: "كفتة لحمة + كفتة فراخ + شيش", price: 200, sizes: [{label:"ربع كيلو",price:200},{label:"نص كيلو",price:340},{label:"كيلو",price:660}] },
    ]
  },
  {
    id: "mashawi-wajbat",
    name: "وجبات مشويات",
    emoji: "🍱",
    items: [
      { id: "mw1", name: "وجبة حنين الشام العائلية", desc: "ربع فرخة + شيش + كفتة لحمة + نص فرخة — مع عيش + تومية + مخلل", price: 770 },
      { id: "mw2", name: "كفتة لحمة + شيش + كفتة فراخ", desc: "وجبة مشويات متنوعة", price: 70 },
      { id: "mw3", name: "جوانح + شيش + نص فرخة", desc: "وجبة مشويات مشكلة", price: 230 },
    ]
  },
  {
    id: "sandwich-western-kilo",
    name: "سندوتش مشويات",
    emoji: "🥪",
    items: [
      { id: "smk1", name: "سندوتش شيش طاووق", desc: "سوري = 100 | فرنساوي = 110", price: 100, sizes: [{label:"سوري",price:100},{label:"فرنساوي",price:115}] },
      { id: "smk2", name: "سندوتش كفتة فراخ", desc: "سوري = 95 | فرنساوي = 105", price: 95, sizes: [{label:"سوري",price:95},{label:"فرنساوي",price:105}] },
      { id: "smk3", name: "سندوتش كفتة لحمة", desc: "سوري = 100 | فرنساوي = 115", price: 100, sizes: [{label:"سوري",price:100},{label:"فرنساوي",price:115}] },
    ]
  },
  {
    id: "fraakh-fahm",
    name: "فراخ على الفحم",
    emoji: "🍗",
    items: [
      { id: "ff1", name: "ربع فرخة مشوية (ورك)", desc: "مع عيش + أرز + تومية + مخلل", price: 135 },
      { id: "ff2", name: "ربع فرخة مشوية (صدر)", desc: "مع عيش + أرز + تومية + مخلل", price: 145 },
      { id: "ff3", name: "نص فرخة مشوية", desc: "مع عيش + أرز + تومية + مخلل", price: 230 },
      { id: "ff4", name: "نص فرخة (2 ورك)", desc: "نص فرخة ورك مشوية", price: 200 },
      { id: "ff5", name: "فرخة كاملة (4 ورك)", desc: "فرخة كاملة مشوية", price: 440 },
      { id: "ff6", name: "فرخة شوايبة كاملة", desc: "فرخة شوايبة كاملة", price: 440 },
      { id: "ff7", name: "نص فرخة شوايبة", desc: "نص فرخة شوايبة", price: 230 },
    ]
  },
  {
    id: "fraakh-rosted",
    name: "فراخ بروستد",
    emoji: "🍳",
    items: [
      { id: "fr1", name: "فراخ بروستد (8 قطع)", desc: "8 قطع فراخ بروستد", price: 470 },
      { id: "fr2", name: "نص بروستد (4 قطع)", desc: "4 قطع فراخ بروستد", price: 250 },
      { id: "fr3", name: "ربع بروستد (2 قطعة)", desc: "2 قطعة فراخ بروستد", price: 150 },
      { id: "fr4", name: "ربع بروستد (ورك + بنوس)", desc: "مع مخلل + تومية + كول سلو + عيش", price: 140 },
    ]
  },
  {
    id: "western",
    name: "ساندوتش الغربي",
    emoji: "🍔",
    items: [
      { id: "w1", name: "كريسبي", desc: "4 قطع دجاج مقرمشة + مايونيز + بطاطس + كاتشب", price: 100 },
      { id: "w2", name: "سكالوب بانيه", desc: "4 شرائح دجاج + مايونيز + خس + بطاطس + كاتشب", price: 100 },
      { id: "w3", name: "فاهيتا", desc: "شرائح دجاج + مايونيز + خس + بطاطس + كاتشب", price: 100 },
      { id: "w4", name: "تشكن رول", desc: "4 أصابع دجاج مشوي + موتزاريلا + تركي مدخن + ذرة — مع مايونيز + مخلل + بطاطس + كاتشب", price: 110 },
      { id: "w5", name: "زنجر", desc: "4 قطع دجاج مقرمشة حارة + مايونيز + خس + بطاطس + كاتشب", price: 105 },
      { id: "w6", name: "برجر دجاج", desc: "برجر دجاج + تومية + طماطم + خس + مخلل + كاتشب", price: 100 },
      { id: "w7", name: "برجر لحم", desc: "برجر لحم + مايونيز + خس + طماطم + بطاطس + مخلل", price: 110 },
    ]
  },
  {
    id: "western-wajbat",
    name: "وجبات الغربي",
    emoji: "🍟",
    items: [
      { id: "ww1", name: "وجبة كريسبي", desc: "4 قطع دجاج مقرمشة + بطاطس + تومية + كول سلو + مخلل + عيش", price: 190 },
      { id: "ww2", name: "وجبة سكالوب بانيه", desc: "4 شرائح دجاج + بطاطس + كول سلو + مخلل + عيش", price: 190 },
      { id: "ww3", name: "وجبة زنجر", desc: "4 قطع دجاج حارة + بطاطس + تومية + كول سلو + مخلل + عيش", price: 190 },
      { id: "ww4", name: "وجبة فاهيتا", desc: "شرائح دجاج + بطاطس + كول سلو + مخلل + عيش", price: 190 },
      { id: "ww5", name: "وجبة تشكن رول", desc: "4 أصابع دجاج مشوي + موتزاريلا + بطاطس + كول سلو + مخلل + عيش", price: 200 },
      { id: "ww6", name: "وجبة كوردون بلو", desc: "4 أصابع كوردون + تركي مدخن + ذرة + بطاطس + تومية + عيش", price: 200 },
    ]
  },
  {
    id: "pizza",
    name: "بيتزا",
    emoji: "🍕",
    items: [
      { id: "p1", name: "بيتزا حنين الشام", desc: "سجق + شيش طاووق + سلامي + سوسيس", price: 150, sizes: [{label:"S",price:150},{label:"M",price:170},{label:"L",price:185}] },
      { id: "p2", name: "بيتزا عشاق الجبن", desc: "أنواع متعددة من الجبن", price: 125, sizes: [{label:"S",price:125},{label:"M",price:145},{label:"L",price:160}] },
      { id: "p3", name: "بيتزا الفصول الأربعة", desc: "بيتزا متنوعة المكونات", price: 125, sizes: [{label:"S",price:125},{label:"M",price:145},{label:"L",price:160}] },
      { id: "p4", name: "بيتزا مشروم", desc: "بيتزا مشروم طازج", price: 120, sizes: [{label:"S",price:120},{label:"M",price:140},{label:"L",price:155}] },
      { id: "p5", name: "بيتزا مارجريتا", desc: "بيتزا مارجريتا كلاسيك", price: 120, sizes: [{label:"S",price:120},{label:"M",price:140},{label:"L",price:155}] },
      { id: "p6", name: "بيتزا شاورما فراخ", desc: "بيتزا بتوبينج شاورما فراخ", price: 145, sizes: [{label:"S",price:145},{label:"M",price:160},{label:"L",price:175}] },
      { id: "p7", name: "بيتزا شاورما لحمة", desc: "بيتزا بتوبينج شاورما لحمة", price: 145, sizes: [{label:"S",price:145},{label:"M",price:160},{label:"L",price:175}] },
      { id: "p8", name: "بيتزا شاورما ميكس", desc: "شاورما لحمة وفراخ على بيتزا", price: 155, sizes: [{label:"S",price:155},{label:"M",price:170},{label:"L",price:185}] },
      { id: "p9", name: "بيتزا سوسيس", desc: "بيتزا سوسيس", price: 120, sizes: [{label:"S",price:120},{label:"M",price:135},{label:"L",price:150}] },
      { id: "p10", name: "بيتزا سجق سوري", desc: "سجق سوري أصيل", price: 120, sizes: [{label:"S",price:120},{label:"M",price:135},{label:"L",price:155}] },
      { id: "p11", name: "بيتزا سلامي", desc: "بيتزا سلامي", price: 120, sizes: [{label:"S",price:120},{label:"M",price:135},{label:"L",price:155}] },
      { id: "p12", name: "بيتزا بسطرمة", desc: "بيتزا بسطرمة", price: 120, sizes: [{label:"S",price:120},{label:"M",price:135},{label:"L",price:155}] },
      { id: "p13", name: "بيتزا شيش طاووق", desc: "بيتزا شيش طاووق", price: 140, sizes: [{label:"S",price:140},{label:"M",price:155},{label:"L",price:175}] },
      { id: "p14", name: "بيتزا تونة", desc: "بيتزا تونة طازة", price: 140, sizes: [{label:"S",price:140},{label:"M",price:155},{label:"L",price:175}] },
      { id: "p15", name: "بيتزا دجاج مدخن", desc: "دجاج مدخن على بيتزا", price: 140, sizes: [{label:"S",price:140},{label:"M",price:155},{label:"L",price:175}] },
      { id: "p16", name: "بيتزا جمبري", desc: "بيتزا جمبري", price: 160, sizes: [{label:"S",price:160},{label:"M",price:175},{label:"L",price:180}] },
      { id: "p17", name: "بيتزا رانش", desc: "بيتزا رانش", price: 145, sizes: [{label:"S",price:145},{label:"M",price:160},{label:"L",price:175}] },
      { id: "p18", name: "بيتزا باربيكيو", desc: "بيتزا بصوص باربيكيو", price: 145, sizes: [{label:"S",price:145},{label:"M",price:160},{label:"L",price:175}] },
      { id: "p19", name: "إضافة حشو أطراف", desc: "إضافة حشو للأطراف", price: 40, sizes: [{label:"S",price:40},{label:"M",price:45},{label:"L",price:50}] },
    ]
  },
  {
    id: "safeha",
    name: "الصفيحة",
    emoji: "🫓",
    items: [
      { id: "saf1", name: "صفيحة لحمة بالطماطم", desc: "ربع = 210 | نص = 410 | كيلو = 770", price: 210, sizes: [{label:"ربع",price:210},{label:"نص",price:410},{label:"كيلو",price:770}] },
      { id: "saf2", name: "صفيحة لحمة بالبلدي", desc: "ربع = 220 | نص = 425 | كيلو = 800", price: 220, sizes: [{label:"ربع",price:220},{label:"نص",price:425},{label:"كيلو",price:800}] },
      { id: "saf3", name: "صفيحة أرمنية (عنتابي)", desc: "ربع = 210 | نص = 410 | كيلو = 770", price: 210, sizes: [{label:"ربع",price:210},{label:"نص",price:410},{label:"كيلو",price:770}] },
    ]
  },
  {
    id: "manaaqeesh",
    name: "المناقيش",
    emoji: "🫓",
    items: [
      { id: "mn1", name: "جبنة شامية", desc: "مناقيش جبنة شامية", price: 30 },
      { id: "mn2", name: "مكسيكي مع موتزاريلا", desc: "مناقيش مكسيكي مع موتزاريلا", price: 40 },
      { id: "mn3", name: "محمرة سادة", desc: "مناقيش بالمحمرة", price: 35 },
      { id: "mn4", name: "لحمة بالموتزاريلا", desc: "مناقيش لحمة مع موتزاريلا", price: 40 },
      { id: "mn5", name: "زعتر سادة", desc: "مناقيش زعتر سادة", price: 25 },
      { id: "mn6", name: "سوسيس موتزاريلا", desc: "مناقيش سوسيس مع موتزاريلا", price: 40 },
      { id: "mn7", name: "لحمة أرمنية", desc: "مناقيش لحمة أرمنية", price: 40 },
      { id: "mn8", name: "بيض مع موتزاريلا", desc: "مناقيش بيض موتزاريلا", price: 40 },
      { id: "mn9", name: "زيتون مع موتزاريلا", desc: "مناقيش زيتون موتزاريلا", price: 40 },
      { id: "mn10", name: "سلامي موتزاريلا", desc: "مناقيش سلامي موتزاريلا", price: 35 },
      { id: "mn11", name: "لبنة", desc: "مناقيش لبنة", price: 30 },
      { id: "mn12", name: "زعتر بالزيتون", desc: "مناقيش زعتر بزيت", price: 35 },
      { id: "mn13", name: "جواوشي سوري", desc: "مناقيش جواوشي سوري", price: 40 },
      { id: "mn14", name: "زعتر بالخضار", desc: "مناقيش زعتر مع خضار", price: 40 },
      { id: "mn15", name: "تركي موتزاريلا", desc: "مناقيش تركي موتزاريلا", price: 30 },
      { id: "mn16", name: "بيتزا سوارى", desc: "مناقيش بيتزا سوارى", price: 35 },
      { id: "mn17", name: "البرك (سجق + فراخ + موتزاريلا + حلوم)", desc: "مناقيش البرك السوري", price: 30 },
      { id: "mn18", name: "مناقيش حلو - نوتيلا", desc: "مناقيش بالنوتيلا", price: 35 },
      { id: "mn19", name: "مناقيش حلو - نوتيلا بالموز", desc: "مناقيش نوتيلا مع موز", price: 40 },
      { id: "mn20", name: "مناقيش حلو - نوتيلا بالفراولة", desc: "مناقيش نوتيلا مع فراولة", price: 40 },
    ]
  },
  {
    id: "shoureya",
    name: "الشوربة",
    emoji: "🍜",
    items: [
      { id: "shr1", name: "شوربة كريمة ذرة", desc: "شوربة ذرة بالكريمة", price: 60 },
      { id: "shr2", name: "شوربة كريمة مشروم", desc: "شوربة مشروم بالكريمة", price: 60 },
      { id: "shr3", name: "شوربة كريمة فراخ", desc: "شوربة فراخ بالكريمة", price: 60 },
      { id: "shr4", name: "شوربة ميكس", desc: "شوربة ميكس متنوعة", price: 70 },
      { id: "shr5", name: "شوربة عدس", desc: "شوربة عدس تقليدية", price: 55 },
    ]
  },
  {
    id: "macarona",
    name: "المكرونة",
    emoji: "🍝",
    items: [
      { id: "mac1", name: "مكرونة وايت صوص", desc: "مكرونة بصوص أبيض", price: 60 },
      { id: "mac2", name: "مكرونة بالشاميل", desc: "مكرونة بصوص بشاميل", price: 70 },
      { id: "mac3", name: "مكرونة صياني", desc: "مكرونة صياني", price: 45 },
      { id: "mac4", name: "مكرونة مع موتزاريلا", desc: "مكرونة مع جبن موتزاريلا", price: 55 },
      { id: "mac5", name: "مكرونة باللحمة", desc: "مكرونة باللحمة المفرومة", price: 65 },
      { id: "mac6", name: "مكرونة باللحمة مع موتزاريلا", desc: "مكرونة باللحمة مع موتزاريلا", price: 70 },
    ]
  },
  {
    id: "salad-mokabelat",
    name: "سلطات ومقبلات",
    emoji: "🥗",
    items: [
      { id: "sal1", name: "سلطة جرجير", desc: "سلطة جرجير طازة", price: 40 },
      { id: "sal2", name: "سلطة خضار", desc: "سلطة خضار متنوعة", price: 40 },
      { id: "sal3", name: "تبولة", desc: "تبولة سورية أصيلة", price: 45 },
      { id: "sal4", name: "كول سلو", desc: "سلطة كول سلو", price: 25 },
      { id: "sal5", name: "مايونيز تركي", desc: "مايونيز تركي", price: 30 },
      { id: "sal6", name: "فتوش", desc: "سلطة فتوش", price: 40 },
      { id: "sal7", name: "بابا غنوج", desc: "بابا غنوج", price: 45 },
      { id: "sal8", name: "أرز بسمتي", desc: "أرز بسمتي", price: 35 },
      { id: "sal9", name: "باتيه بطاطس", desc: "باتيه بطاطس", price: 35 },
      { id: "sal10", name: "قرص كبة مقلية", desc: "قرص كبة مقلية", price: 30 },
      { id: "sal11", name: "قرص كبة مشوية", desc: "قرص كبة مشوية", price: 30 },
      { id: "sal12", name: "يالنجي ورق عنب", desc: "ورق عنب باليالنجي", price: 30 },
      { id: "sal13", name: "متبل", desc: "متبل سوري", price: 45 },
      { id: "sal14", name: "حمص بالطحينة", desc: "حمص بطحينة", price: 45 },
      { id: "sal15", name: "سمبوسك جبنة", desc: "سمبوسك بالجبنة", price: 20 },
      { id: "sal16", name: "سمبوسك لحمة", desc: "سمبوسك باللحمة", price: 25 },
      { id: "sal17", name: "تومية", desc: "تومية", price: 20 },
      { id: "sal18", name: "مخلل", desc: "مخلل متنوع", price: 20 },
    ]
  }
];

// 2. SUPER CATEGORIES DATA
const superCategories = [
  { id: "all", name: "الكل", emoji: "🌐", catIds: categories.map(c => c.id) },
  { 
    id: "mashawi-shawarma", 
    name: "الشاورما والمشاوي", 
    emoji: "🍗", 
    catIds: ["shawarma", "shawarma-wajbat", "shawarma-kilo", "fatta-shawarma", "mashawi-kilo", "mashawi-wajbat", "sandwich-western-kilo", "fraakh-fahm", "fraakh-rosted", "western", "western-wajbat"] 
  },
  { 
    id: "pizza-pastry", 
    name: "البيتزا والمعجنات", 
    emoji: "🍕", 
    catIds: ["pizza", "safeha", "manaaqeesh"] 
  },
  { 
    id: "appetizers", 
    name: "المقبلات والسلطات", 
    emoji: "🥗", 
    catIds: ["salad-mokabelat", "shoureya", "macarona"] 
  }
];

// ===================== APPLICATION STATE =====================
let cart = [];
let selectedSuperCategoryId = "all";
let selectedCategoryId = "shawarma";
let selectedSizes = {};
let currentStep = 1;
let searchQuery = "";

// ===================== INITIALIZATION =====================
function init() {
  buildSuperTabs();
  buildTabs();
  renderMenu();
  renderCartStep(1);
  setupSearchListener();
  setupScrollDots();
}

// ===================== SEARCH SYSTEM =====================
function setupSearchListener() {
  const searchEl = document.getElementById("menuSearch");
  if (!searchEl) return;
  searchEl.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderMenu();
  });
}

// ===================== MENU & TABS BUILDERS =====================
function buildSuperTabs() {
  const superEl = document.getElementById("superCategoryTabs");
  if (!superEl) return;
  superEl.innerHTML = superCategories.map(sc => `
    <button class="super-tab ${sc.id === selectedSuperCategoryId ? 'active' : ''}"
      onclick="selectSuperCategory('${sc.id}')">
      <span>${sc.emoji}</span> ${sc.name}
    </button>
  `).join('');
}

function buildTabs() {
  const tabsEl = document.getElementById('categoryTabs');
  if (!tabsEl) return;
  
  // Filter categories that belong to active super category
  const activeSuper = superCategories.find(sc => sc.id === selectedSuperCategoryId);
  const filteredCats = categories.filter(c => activeSuper.catIds.includes(c.id));
  
  // If active category is not in the filtered list, change active subcategory to the first one available
  if (filteredCats.length > 0 && !filteredCats.some(c => c.id === selectedCategoryId)) {
    selectedCategoryId = filteredCats[0].id;
  }
  
  tabsEl.innerHTML = filteredCats.map(cat => `
    <button class="cat-tab ${cat.id === selectedCategoryId ? 'active' : ''}"
      onclick="selectCategory('${cat.id}')">
      <span>${cat.emoji}</span> ${cat.name}
    </button>
  `).join('');
}

function selectSuperCategory(superId) {
  selectedSuperCategoryId = superId;
  buildSuperTabs();
  buildTabs();
  buildScrollDots();

  // Reset scroll to start
  const tabsEl = document.getElementById('categoryTabs');
  if (tabsEl) tabsEl.scrollLeft = 0;

  renderMenu();
  setTimeout(updateScrollIndicators, 150);
}

function selectCategory(catId) {
  selectedCategoryId = catId;
  buildTabs();
  renderMenu();
  syncActiveDot();

  // Snap the selected tab to the center of the scrollable bar
  snapTabToCenter(catId);
  setTimeout(updateScrollIndicators, 200);
}

// Smoothly snaps the given category tab to the center of the tabs bar
function snapTabToCenter(catId) {
  const tabsEl = document.getElementById('categoryTabs');
  if (!tabsEl) return;

  const activeTab = tabsEl.querySelector('.cat-tab.active');
  if (!activeTab) return;

  // Calculate offset to center the active tab inside the container
  const containerWidth = tabsEl.clientWidth;
  const tabOffset = activeTab.offsetLeft;
  const tabWidth  = activeTab.offsetWidth;
  const scrollTo  = tabOffset - (containerWidth / 2) + (tabWidth / 2);

  tabsEl.scrollTo({ left: scrollTo, behavior: 'smooth' });
}

function updateScrollIndicators() {
  const wrapper = document.querySelector('.category-tabs-wrapper');
  const tabs = document.getElementById('categoryTabs');
  if (!wrapper || !tabs) return;

  const scrollLeft = tabs.scrollLeft;
  const scrollWidth = tabs.scrollWidth;
  const clientWidth = tabs.clientWidth;

  // Abs value is browser-agnostic for RTL scroll math
  const absScrollLeft = Math.abs(scrollLeft);
  const maxScroll = scrollWidth - clientWidth;

  const isRightmost = absScrollLeft < 8;
  const isLeftmost = absScrollLeft >= (maxScroll - 8);

  if (scrollWidth <= clientWidth) {
    wrapper.classList.remove('can-scroll-right', 'can-scroll-left');
    return;
  }

  // Right fade indicator
  if (isRightmost) {
    wrapper.classList.remove('can-scroll-right');
  } else {
    wrapper.classList.add('can-scroll-right');
  }

  // Left fade indicator
  if (isLeftmost) {
    wrapper.classList.remove('can-scroll-left');
  } else {
    wrapper.classList.add('can-scroll-left');
  }
}

// ===================== SCROLL DOTS SYSTEM =====================
function setupScrollDots() {
  const tabs = document.getElementById('categoryTabs');
  if (!tabs) return;

  buildScrollDots();

  // Keep dots in sync while user swipes/scrolls the tab bar
  tabs.addEventListener('scroll', () => {
    updateScrollIndicators();
    syncActiveDotByScroll();
  });
  window.addEventListener('resize', () => {
    buildScrollDots();
    updateScrollIndicators();
  });
  setTimeout(updateScrollIndicators, 150);
}

function buildScrollDots() {
  const dotsBar = document.getElementById('scrollDotsBar');
  if (!dotsBar) return;

  const activeSuper = superCategories.find(sc => sc.id === selectedSuperCategoryId);
  const filteredCats = categories.filter(c => activeSuper.catIds.includes(c.id));

  // Only show dots when there are more than a handful of tabs
  if (filteredCats.length <= 4) {
    dotsBar.innerHTML = '';
    return;
  }

  dotsBar.innerHTML = filteredCats.map((cat, idx) => `
    <div class="scroll-dot ${cat.id === selectedCategoryId ? 'active' : ''}"
         title="${cat.name}"
         onclick="selectCategory('${cat.id}')">
    </div>
  `).join('');
}

function syncActiveDot() {
  const dots = document.querySelectorAll('.scroll-dot');
  const activeSuper = superCategories.find(sc => sc.id === selectedSuperCategoryId);
  const filteredCats = categories.filter(c => activeSuper.catIds.includes(c.id));

  dots.forEach((dot, idx) => {
    const isActive = filteredCats[idx] && filteredCats[idx].id === selectedCategoryId;
    dot.classList.toggle('active', isActive);
  });
}

function syncActiveDotByScroll() {
  // Find which tab is most visible and highlight matching dot
  const tabs = document.getElementById('categoryTabs');
  if (!tabs) return;
  const tabButtons = tabs.querySelectorAll('.cat-tab');
  const containerRect = tabs.getBoundingClientRect();
  let bestIdx = 0;
  let bestOverlap = -1;

  tabButtons.forEach((btn, idx) => {
    const r = btn.getBoundingClientRect();
    const overlap = Math.min(r.right, containerRect.right) - Math.max(r.left, containerRect.left);
    if (overlap > bestOverlap) { bestOverlap = overlap; bestIdx = idx; }
  });

  const dots = document.querySelectorAll('.scroll-dot');
  dots.forEach((dot, i) => dot.classList.toggle('active', i === bestIdx));
}

function renderMenu() {
  const contentEl = document.getElementById('menuContent');
  if (!contentEl) return;

  // Scenario A: User is using the Search Bar
  if (searchQuery.length > 0) {
    let matchingItems = [];
    categories.forEach(cat => {
      cat.items.forEach(item => {
        if (item.name.toLowerCase().includes(searchQuery) || (item.desc && item.desc.toLowerCase().includes(searchQuery))) {
          // Keep category reference for card styling or info
          matchingItems.push({ ...item, categoryEmoji: cat.emoji, categoryName: cat.name });
        }
      });
    });

    if (matchingItems.length === 0) {
      contentEl.innerHTML = `
        <div style="text-align:center;padding:5rem 2rem;color:var(--text-muted);">
          <div style="font-size:3rem;margin-bottom:1.5rem;opacity:0.5;">🔍</div>
          <p style="font-weight:700;font-size:1.2rem;color:#fff;">مفيش نتايج للبحث ده</p>
          <p style="font-size:0.9rem;margin-top:0.5rem;">جرب تبحث بكلمة تانية زي "شاورما" أو "بيتزا"</p>
        </div>
      `;
      return;
    }

    contentEl.innerHTML = `
      <div class="menu-category visible">
        <div class="category-title">🔍 نتائج البحث عن "${searchQuery}" (${matchingItems.length})</div>
        <div class="items-grid">
          ${matchingItems.map(item => renderItem(item)).join('')}
        </div>
      </div>
    `;
    return;
  }

  // Scenario B: Standard Tab Filtering
  const cat = categories.find(c => c.id === selectedCategoryId);
  if (!cat) return;

  contentEl.innerHTML = `
    <div class="menu-category visible">
      <div class="category-title">${cat.emoji} ${cat.name}</div>
      <div class="items-grid">
        ${cat.items.map(item => renderItem(item)).join('')}
      </div>
    </div>
  `;
}

function renderItem(item) {
  const hasSizes = item.sizes && item.sizes.length > 0;
  const selectedSize = hasSizes ? (selectedSizes[item.id] || item.sizes[0]) : null;
  const displayPrice = selectedSize ? selectedSize.price : item.price;
  
  let sizesHtml = '';
  if (hasSizes) {
    sizesHtml = `
      <div class="size-label">اختر النوع / الحجم:</div>
      <div class="size-options">
        ${item.sizes.map(sz => `
          <button class="size-btn ${(!selectedSizes[item.id] && item.sizes[0].label === sz.label) || (selectedSizes[item.id]?.label === sz.label) ? 'selected' : ''}"
            onclick="selectSize('${item.id}', ${JSON.stringify(sz).replace(/"/g,"'")})">
            ${sz.label} — ${sz.price} ج
          </button>
        `).join('')}
      </div>
    `;
  }

  return `
    <div class="menu-item" id="item-${item.id}">
      <div class="item-header">
        <div class="item-name">${item.name}</div>
      </div>
      ${item.desc ? `<div class="item-desc">${item.desc}</div>` : ''}
      ${sizesHtml}
      <div class="item-footer">
        <div class="price-container">
          <div class="item-price" id="price-${item.id}">${displayPrice} جنيه</div>
        </div>
        <button class="add-btn" onclick="addToCart('${item.id}')">+</button>
      </div>
    </div>
  `;
}

function selectSize(itemId, size) {
  selectedSizes[itemId] = size;
  renderMenu();
}

// ===================== CART CORE LOGIC =====================
function addToCart(itemId) {
  const cat = categories.find(c => c.items.some(i => i.id === itemId));
  const item = cat?.items.find(i => i.id === itemId);
  if (!item) return;

  const selectedSize = item.sizes ? (selectedSizes[itemId] || item.sizes[0]) : null;
  const price = selectedSize ? selectedSize.price : item.price;
  const sizeName = selectedSize ? selectedSize.label : '';
  const cartKey = itemId + '_' + (sizeName || 'default');
  
  const existing = cart.find(c => c.key === cartKey);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ key: cartKey, itemId, name: item.name, price, size: sizeName, qty: 1 });
  }

  updateFAB();
  flashAddBtn(itemId);
  renderCartStep(currentStep);
  showToast('تمت الإضافة للسلة 🛒');
}

function flashAddBtn(itemId) {
  const btn = document.querySelector(`#item-${itemId} .add-btn`);
  if (!btn) return;
  btn.innerHTML = '✓';
  btn.style.background = 'var(--secondary)';
  setTimeout(() => {
    btn.innerHTML = '+';
    btn.style.background = 'var(--primary)';
  }, 800);
}

function removeFromCart(key) {
  cart = cart.filter(c => c.key !== key);
  updateFAB();
  renderCartStep(currentStep);
}

function changeQty(key, delta) {
  const item = cart.find(c => c.key === key);
  if (!item) return;
  item.qty += delta;
  
  if (item.qty <= 0) {
    removeFromCart(key);
  } else {
    updateFAB();
    renderCartStep(currentStep);
  }
}

function updateFAB() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cartCount');
  if (badge) {
    badge.textContent = count;
    count > 0 ? badge.classList.add('visible') : badge.classList.remove('visible');
  }
  
  // Floating Action Button vibration/pulse when new items added
  const fabBtn = document.querySelector('.fab-cart');
  if (fabBtn && count > 0) {
    fabBtn.style.animation = 'pulse-button 0.3s ease';
    setTimeout(() => { fabBtn.style.animation = 'none'; }, 300);
  }
  
  // Update header subtitle inside the bottom sheet
  const sub = document.getElementById('cartHeaderSub');
  if (sub) {
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    sub.textContent = count > 0 ? `${count} وجبة • الإجمالي ${total} جنيه` : 'السلة فاضية حالياً';
  }
}

// ===================== CART SHEET TRANSITIONS =====================
function toggleCart() {
  const overlay = document.getElementById('cartOverlay');
  const sidebar = document.getElementById('cartSidebar');
  if (!overlay || !sidebar) return;

  overlay.classList.toggle('open');
  sidebar.classList.toggle('open');
  
  // Reset checkout step to step 1 when opening the cart
  if (sidebar.classList.contains('open')) {
    goToStep(1);
  }
}

function goToStep(step) {
  if (step === 2 && cart.length === 0) {
    showToast('ضيف أصناف الأول! 🛒');
    return;
  }
  
  currentStep = step;
  
  // Update UI headers
  [1, 2, 3].forEach(n => {
    const btn = document.getElementById(`step${n}Btn`);
    if (btn) btn.classList.toggle('active', n === step);
  });
  
  renderCartStep(step);
}

function renderCartStep(step) {
  const body = document.getElementById('cartBody');
  const footer = document.getElementById('cartFooter');
  if (!body || !footer) return;

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const count = cart.reduce((s, c) => s + c.qty, 0);

  if (step === 1) {
    // ---- STEP 1: ITEMS IN CART ----
    if (cart.length === 0) {
      body.innerHTML = `
        <div class="empty-cart">
          <div class="empty-cart-icon">🛍️</div>
          <p style="font-weight:800;font-size:1.1rem;color:#fff;">طلبك فاضي</p>
          <p style="font-size:0.9rem;margin-top:0.5rem;color:var(--text-muted);">ضيف أكلات من قائمة الطعام لبدء طلبك</p>
        </div>`;
      footer.style.display = 'none';
      return;
    }

    body.innerHTML = `
      ${cart.map(c => `
        <div class="cart-item">
          <div class="cart-item-emoji">🍽️</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${c.name}</div>
            ${c.size ? `<span class="cart-item-size">${c.size}</span>` : ''}
            <div class="cart-item-bottom">
              <div class="cart-item-price">${c.price * c.qty} جنيه</div>
              <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty('${c.key}', -1)">−</button>
                <span class="qty-num">${c.qty}</span>
                <button class="qty-btn" onclick="changeQty('${c.key}', 1)">+</button>
              </div>
            </div>
          </div>
        </div>
      `).join('')}
      
      <div class="cart-summary-bar">
        <div class="cart-summary-item">
          <div class="cart-summary-label">عدد الوجبات</div>
          <div class="cart-summary-val">${count}</div>
        </div>
        <div class="cart-summary-divider"></div>
        <div class="cart-summary-item">
          <div class="cart-summary-label">الحساب الإجمالي</div>
          <div class="cart-summary-val green">${total} جنيه</div>
        </div>
        <div class="cart-summary-divider"></div>
        <div class="cart-summary-item">
          <div class="cart-summary-label">التوصيل</div>
          <div class="cart-summary-val" style="font-size:0.85rem;color:var(--secondary-light);">حسب العنوان</div>
        </div>
      </div>
    `;

    footer.style.display = 'block';
    footer.innerHTML = `
      <button class="btn-next" onclick="goToStep(2)">التالي — بيانات التوصيل ←</button>
    `;

  } else if (step === 2) {
    // ---- STEP 2: DELIVERY FORM ----
    const savedPhone = window._savedPhone || '';
    const savedAddr = window._savedAddr || '';
    const savedNotes = window._savedNotes || '';

    body.innerHTML = `
      <div class="delivery-note">
        <span>⚠️</span> تنبيه: سعر التوصيل يتم حسابه بشكل مستقل حسب مكان السكن.
      </div>
      <div class="order-form">
        <div class="form-group">
          <label class="form-label">رقم التليفون للتواصل *</label>
          <input class="form-input" type="tel" id="phoneInput" placeholder="01XXXXXXXXX" value="${savedPhone}" required>
        </div>
        <div class="form-group">
          <label class="form-label">العنوان بالتفصيل الممل *</label>
          <input class="form-input" type="text" id="addressInput" placeholder="المنطقة، الشارع، علامة مميزة، رقم الشقة..." value="${savedAddr}" required>
        </div>
        <div class="form-group">
          <label class="form-label">أي ملاحظات خاصة؟ (اختياري)</label>
          <textarea class="form-input" id="notesInput" placeholder="مثال: بدون بصل، زيادة تومية، الاتصال قبل الوصول..." rows="3" style="resize:none;">${savedNotes}</textarea>
        </div>
      </div>
    `;

    footer.style.display = 'block';
    footer.innerHTML = `
      <div class="cart-nav-btns">
        <button class="btn-back" onclick="goToStep(1)">← رجوع</button>
        <button class="btn-next" onclick="validateAndGoStep3()">التالي — مراجعة الطلب ←</button>
      </div>
    `;

  } else if (step === 3) {
    // ---- STEP 3: REVIEWS & CONFIRMATION ----
    const phone = window._savedPhone || '';
    const address = window._savedAddr || '';
    const notes = window._savedNotes || '';

    body.innerHTML = `
      <div style="margin-bottom:1.5rem;">
        <div style="font-size:0.85rem;color:var(--text-muted);font-weight:800;margin-bottom:0.8rem;text-transform:uppercase;">ملخص طلبك</div>
        <div class="confirm-items">
          ${cart.map(c => `
            <div class="confirm-row">
              <span style="color:#fff;">
                ${c.name} ${c.size ? `<span style="color:var(--primary-light);font-size:0.8rem;">(${c.size})</span>` : ''} × ${c.qty}
              </span>
              <span style="color:var(--secondary-light);font-weight:800;">${c.price * c.qty} جنيه</span>
            </div>
          `).join('')}
        </div>
        <div class="confirm-total-row">
          <span>الحساب الإجمالي</span>
          <span>${total} جنيه</span>
        </div>
        <div class="delivery-note" style="margin-top:1rem;margin-bottom:0;">⚠️ السعر أعلاه لا يشمل خدمة التوصيل</div>
      </div>
      
      <div style="background:rgba(255,255,255,0.02);border:1px solid var(--border-color);border-radius:20px;padding:1.4rem;">
        <div style="font-size:0.85rem;color:var(--text-muted);font-weight:800;margin-bottom:0.8rem;text-transform:uppercase;">تفاصيل التوصيل والاتصال</div>
        <div style="font-size:1rem;color:#fff;margin-bottom:0.5rem;font-weight:700;">📞 ${phone}</div>
        <div style="font-size:1rem;color:#fff;font-weight:700;line-height:1.5;">📍 ${address}</div>
        ${notes ? `<div style="font-size:0.9rem;color:var(--text-muted);margin-top:0.8rem;border-top:1px solid rgba(255,255,255,0.03);padding-top:0.8rem;">📝 <strong>ملاحظات:</strong> ${notes}</div>` : ''}
      </div>
    `;

    footer.style.display = 'block';
    footer.innerHTML = `
      <div class="cart-nav-btns">
        <button class="btn-back" onclick="goToStep(2)">← تعديل</button>
        <button class="btn-next" style="background:linear-gradient(135deg, #25D366, #1aaa52);color:#fff;box-shadow:0 8px 25px rgba(37,211,102,0.3);" onclick="sendOrder()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="flex-shrink:0"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          تأكيد وإرسال للواتساب
        </button>
      </div>
    `;
  }
}

function validateAndGoStep3() {
  const phone = document.getElementById('phoneInput')?.value?.trim();
  const address = document.getElementById('addressInput')?.value?.trim();
  const notes = document.getElementById('notesInput')?.value?.trim() || '';

  if (!phone) {
    showToast('من فضلك دخل رقم التليفون! 📞');
    return;
  }
  if (!phone.match(/^01[0125][0-9]{8}$/)) {
    showToast('رقم التليفون مش مظبوط، لازم 11 رقم! 📱');
    return;
  }
  if (!address || address.length < 8) {
    showToast('من فضلك اكتب العنوان بالتفصيل! 📍');
    return;
  }

  // Save state
  window._savedPhone = phone;
  window._savedAddr = address;
  window._savedNotes = notes;

  goToStep(3);
}

// ===================== WA ORDER SENDER =====================
function sendOrder() {
  const phone = window._savedPhone || '';
  const address = window._savedAddr || '';
  const notes = window._savedNotes || '';

  if (!phone || !address || cart.length === 0) {
    showToast('في بيانات ناقصة للطلب!');
    return;
  }

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  
  let msg = '🟢 *طلب جديد من موقع حنين الشام* 🇸🇾\n';
  msg += '━━━━━━━━━━━━━━━━\n\n';
  msg += '📋 *تفاصيل الطلب:*\n';
  cart.forEach((c, idx) => {
    msg += `${idx + 1}. *${c.name}* ${c.size ? `(${c.size})` : ''}\n`;
    msg += `   الكمية: ${c.qty} × السعر: ${c.price} = *${c.price * c.qty} جنيه*\n`;
  });
  
  msg += '\n━━━━━━━━━━━━━━━━\n';
  msg += `💰 *الحساب الإجمالي:* *${total} جنيه*\n`;
  msg += '⚠️ *ملاحظة: السعر لا يشمل خدمة التوصيل*\n';
  msg += '━━━━━━━━━━━━━━━━\n\n';
  
  msg += `📞 *رقم تليفون العميل:* ${phone}\n`;
  msg += `📍 *عنوان التوصيل:* ${address}\n`;
  if (notes) {
    msg += `📝 *ملاحظات الزبون:* ${notes}\n`;
  }
  
  msg += '\n✨ *شكراً لاختياركم مطعم حنين الشام!*';

  // Opens WhatsApp in a new tab with encoded text
  const waUrl = 'https://wa.me/201097103009?text=' + encodeURIComponent(msg);
  window.open(waUrl, '_blank');
  
  // Success feedback and cart clearing option
  showToast('تم فتح واتساب لإرسال الطلب! ✅');
  
  // Optionally close cart drawer after a small delay
  setTimeout(() => {
    toggleCart();
  }, 1000);
}

// ===================== MODERN TOAST & UTILS =====================
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    document.body.appendChild(t);
  }
  t.innerHTML = `<span>🔔</span> ${msg}`;
  t.classList.add('show');
  
  setTimeout(() => {
    t.classList.remove('show');
  }, 3000);
}

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    // Offset for fixed header blur navbar
    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = section.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

// Initialize on document loaded
document.addEventListener("DOMContentLoaded", init);
