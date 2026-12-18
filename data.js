const CFG = {
  key: 'hd', ver: '1', mode: 'booking',
  name: 'Hurghadivers', nameAr: 'هورغاديفرز', logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='10' fill='%23073b5a'/%3E%3Cpath d='M6 22c4-4 8-4 12 0s8 4 12 0 6-3 6-3' stroke='%2337d0e0' stroke-width='3' fill='none' stroke-linecap='round'/%3E%3C/svg%3E",
  phone: '01011618171', wa: '201011618171',
  items: [
    { id: 'First dive (no experience)', en: 'First dive (no experience)', ar: 'الغطسة الأولى (دون خبرة)', due: 180 },
    { id: 'Daily boat dives', en: 'Daily boat dives', ar: 'غطسات يومية بالمركب', due: 180 },
    { id: 'Private guide', en: 'Private guide', ar: 'مرشد خاص', due: 180 },
    { id: 'PADI course', en: 'PADI course', ar: 'دورة PADI', due: 365 }
  ],
  book: { itemLabel: { en: 'Dive', ar: 'الغطسة' }, multi: false,
    extra: [{ id: 'ppl', label: { en: 'People', ar: 'عدد الأفراد' } }, { id: 'lvl', label: { en: 'Level', ar: 'المستوى' } }, { id: 'hotel', label: { en: 'Hotel (pickup)', ar: 'الفندق (الاستلام)' } }] },
  slots: ['07:30', '08:00', '08:30', '09:00', '13:00'], cap: 99,
  dashName: { en: 'Dive center dashboard', ar: 'لوحة تحكم مركز الغوص' }, newLabel: { en: 'New booking', ar: 'حجز جديد' }, clientsLabel: { en: 'Divers', ar: 'الغواصون' }, visitWord: { en: 'dives', ar: 'غطسات' },
  tip: { en: 'Demo with sample divers. Bookings from the website appear here instantly. One tap to confirm, send the pickup time on WhatsApp, or mark the dive done. Every diver has a file with level, certification and medical notes. In the real version this is protected by a login and stored in a secure online database.', ar: 'نسخة تجريبية بغواصين افتراضيين. الحجوزات من الموقع تظهر هنا فورًا. ضغطة واحدة للتأكيد أو لإرسال موعد الاستلام على واتساب أو لإنهاء الغطسة. لكل غواص ملف فيه المستوى والشهادة والملاحظات الطبية. في النسخة الحقيقية تكون محمية بكلمة مرور ومحفوظة في قاعدة بيانات آمنة.' },
  dueLabel: { en: 'Invite back', ar: 'دعوة للعودة' }, dueStat: { en: 'Divers to invite back', ar: 'غواصون لدعوتهم' }, dueBtn: { en: 'WhatsApp: come dive again', ar: 'واتساب: تعال اغطس تاني' },
  clientFields: [{ id: 'cert', en: 'Certification', ar: 'الشهادة' }, { id: 'country', en: 'Country / language', ar: 'البلد / اللغة' }, { id: 'medical', en: 'Medical notes', ar: 'ملاحظات طبية' }, { id: 'gear', en: 'Gear size', ar: 'مقاس المعدات' }],
  flow: [{ id: 'New', en: 'New', ar: 'جديد', c: '#b7791f' }, { id: 'Confirmed', en: 'Confirmed', ar: 'مؤكد', c: '#2563eb', btn: { en: 'Confirm', ar: 'تأكيد' } }, { id: 'Done', en: 'Done', ar: 'تم', c: '#2f7d4f', btn: { en: 'Dive done', ar: 'تمت الغطسة' } }, { id: 'No-show', en: 'No-show', ar: 'لم يحضر', c: '#b42318' }],
  next: { New: 'Confirmed', Confirmed: 'Done' }, closed: ['Done', 'No-show'], done: ['Done'], lost: 'No-show',
  msg: { remind: (r, X, f, it) => X(`Hi ${f(r.name)}, this is Hurghadivers. Your ${it(r)} is confirmed for ${S.niceDay(r.date)}. Pickup from ${r.extra?.hotel || 'your hotel'} at ${S.t12(r.time)}. See you on the boat!`, `أهلًا ${f(r.name)}، معك هورغاديفرز. تم تأكيد ${it(r)} يوم ${S.niceDay(r.date)}. الاستلام من ${r.extra?.hotel || 'فندقك'} الساعة ${S.t12(r.time)}. نراك على المركب!`),
    due: (c, X, f) => X(`Hi ${f(c.name)}, Hurghadivers here. The Red Sea misses you! Coming back to Hurghada soon? Reply and we will save you a spot on the boat.`, `أهلًا ${f(c.name)}، معك هورغاديفرز. البحر الأحمر وحشك! راجع الغردقة قريب؟ رد علينا ونحجزلك مكان على المركب.`) },
  seed: [
    ['Anna Müller', '+49 151 2345678', '', { 'Daily boat dives': 1 }, 0, '08:00', 'Confirmed', { ppl: '2', lvl: 'Advanced or higher', hotel: 'Steigenberger Aqua Magic' }],
    ['Omar Khaled', '01012345678', '', { 'First dive (no experience)': 1 }, 0, '08:30', 'New', { ppl: '3', lvl: 'Never dived', hotel: 'Sunrise Holidays' }, 'Family, 2 kids 12+', 'Website'],
    ['Piotr Nowak', '+48 601 234 567', '', { 'PADI course': 1 }, 1, '08:00', 'New', { ppl: '1', lvl: 'Never dived', hotel: 'Hilton Plaza' }, 'Open Water, 4 days', 'Website'],
    ['Sara Ahmed', '01112345678', '', { 'Private guide': 1 }, 2, '09:00', 'Confirmed', { ppl: '2', lvl: 'Open Water', hotel: 'Marriott' }],
    ['Anna Müller', '+49 151 2345678', '', { 'Daily boat dives': 1 }, -190, '08:00', 'Done', { ppl: '2', lvl: 'Advanced or higher', hotel: 'Steigenberger Aqua Magic' }],
    ['Liam Brown', '+44 7700 900123', '', { 'First dive (no experience)': 1 }, -200, '08:30', 'Done', { ppl: '2', lvl: 'Never dived', hotel: 'Jaz Aquamarine' }]
  ],
  seedNotes: { '491512345678': { cert: 'PADI Advanced, 60 dives', country: 'Germany / German, English', medical: 'None', gear: 'M, fins 40' } }
};
