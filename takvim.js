// Haftalık takvim. Her gün: { kim, ne, saat, ozel }
// ozel: true olanlar vurgulu ve 🎉 ile gösterilir.
// alt: true olanlar bir üstteki satırın alt maddesi olarak girintili gösterilir.
window.TAKVIM = {
  '2026-12-28': [
    { kim: 'Umur', ne: 'Yoya 🎮' },
    { kim: 'Umur', ne: 'ICC ❤️' }
  ],
  '2026-12-29': [
    { kim: 'Merve', ne: 'İş 💼', saat: '13:00-17:00' }
  ],
  '2026-12-30': [
    { kim: 'Merve', ne: 'İş 💼', saat: '11:30-14:30' },
    { ne: 'Kerem 7 aylık!', ozel: true },
    { ne: 'Faruk & Kader' }
  ],
  '2026-12-31': [
    { ne: 'Yılbaşı 🎄🎅', ozel: true }
  ],
  '2027-01-01': [
    { ne: 'Kahvaltı 🍳' }
  ],
  '2027-01-02': [
    { ne: "Ata'nın doğum günü 🎂" }
  ],
  '2027-01-03': [
    { ne: 'Cimri 🐙' },
    { kim: 'Umur', ne: 'Halı saha ⚽', saat: '21:00' }
  ]
};
