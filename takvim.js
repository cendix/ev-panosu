// Haftalık takvim. Her gün: { kim, ne, saat, ozel }
// ozel: true olanlar vurgulu ve 🎉 ile gösterilir.
// alt: true olanlar bir üstteki satırın alt maddesi olarak girintili gösterilir.
window.TAKVIM = {
  '2026-12-14': [
    { kim: 'Umur', ne: 'Yoya 🎮' }
  ],
  '2026-12-15': [],
  '2026-12-16': [
    { kim: 'Merve', ne: 'Pilates 🧘‍♀️', saat: '12:30' },
    { kim: 'Umur', ne: 'Halı saha? ⚽' }
  ],
  '2026-12-17': [
    { kim: 'Umur', ne: 'Yoya 🎮' }
  ],
  '2026-12-18': [
    { kim: 'Umur', ne: 'Eminönü ⛴️' },
    { ne: 'Murat & Ayşegül 🎁' }
  ],
  '2026-12-19': [
    { ne: 'Umiş\'in doğum günü ♥', ozel: true },
    { kim: 'Kahvaltı', ne: 'Ethem Efendi 🥐', alt: true },
    { kim: 'Akşam', ne: 'Burak & Serhan 🍺', alt: true }
  ],
  '2026-12-20': [
    { kim: 'Umur', ne: 'SPA 💆' },
    { kim: 'Umur', ne: 'Halı saha ⚽', saat: '21:00' }
  ]
};
