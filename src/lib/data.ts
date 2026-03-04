import {
  Bus,
  Leaf,
  Building2,
  HeartPulse,
  GraduationCap,
  Landmark,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Temalar", href: "#temalar" },
  { label: "Ödüller", href: "#oduller" },
  { label: "Takvim", href: "#takvim" },
  { label: "Jüri", href: "#juri" },
  { label: "SSS", href: "/faq" },
  { label: "Sponsorlar", href: "/sponsors" },
];

export const STATS = [
  { value: "500+", label: "Katılımcı" },
  { value: "150K ₺", label: "Toplam Ödül" },
  { value: "48", label: "Saat" },
  { value: "6", label: "Tema" },
  { value: "20+", label: "Mentor" },
];

export const THEMES = [
  {
    id: "ulasim",
    number: "01",
    title: "Akıllı Ulaşım",
    description:
      "Kayseri'nin ulaşım altyapısını akıllı teknolojilerle dönüştürecek çözümler geliştirin. Trafik optimizasyonu, toplu taşıma iyileştirmeleri ve sürdürülebilir mobilite.",
    icon: Bus,
    category: "Ulaşım",
  },
  {
    id: "cevre",
    number: "02",
    title: "Sürdürülebilir Çevre",
    description:
      "Çevre kirliliğini azaltmak, enerji verimliliğini artırmak ve sürdürülebilir yaşam alanları oluşturmak için yenilikçi projeler tasarlayın.",
    icon: Leaf,
    category: "Çevre",
  },
  {
    id: "dijital",
    number: "03",
    title: "Dijital Belediyecilik",
    description:
      "Belediye hizmetlerini dijitalleştiren, vatandaş deneyimini iyileştiren ve şeffaf yönetimi destekleyen platformlar oluşturun.",
    icon: Building2,
    category: "Dijital",
  },
  {
    id: "saglik",
    number: "04",
    title: "Sağlık & Refah",
    description:
      "Toplum sağlığını iyileştiren, sağlık hizmetlerine erişimi kolaylaştıran ve bireylerin refahını artıran teknoloji çözümleri üretin.",
    icon: HeartPulse,
    category: "Sağlık",
  },
  {
    id: "egitim",
    number: "05",
    title: "Eğitim & Gençlik",
    description:
      "Eğitimde fırsat eşitliği sağlayan, gençlerin potansiyelini ortaya çıkaran ve dijital okuryazarlığı artıran projeler geliştirin.",
    icon: GraduationCap,
    category: "Eğitim",
  },
  {
    id: "kultur",
    number: "06",
    title: "Kültür & Turizm",
    description:
      "Kayseri'nin zengin kültürel mirasını ve turizm potansiyelini dijital dünyaya taşıyacak yaratıcı çözümler tasarlayın.",
    icon: Landmark,
    category: "Kültür",
  },
];

export const THEME_CATEGORIES = [
  "Hepsi",
  "Ulaşım",
  "Çevre",
  "Dijital",
  "Sağlık",
  "Eğitim",
  "Kültür",
];

export const PRIZES = [
  {
    place: 1,
    title: "Birincilik Ödülü",
    amount: "75.000 ₺",
    perks: [
      "Erciyes Teknopark'ta 6 ay ofis kullanımı",
      "Mentörlük programına katılım",
      "Basın ve medya desteği",
      "Kayseri BB ile PoC fırsatı",
    ],
  },
  {
    place: 2,
    title: "İkincilik Ödülü",
    amount: "45.000 ₺",
    perks: [
      "Erciyes Teknopark'ta 3 ay ofis kullanımı",
      "Mentörlük programına katılım",
      "Girişim ekosistemi ağına erişim",
    ],
  },
  {
    place: 3,
    title: "Üçüncülük Ödülü",
    amount: "30.000 ₺",
    perks: [
      "Erciyes Teknopark kuluçka programı",
      "Mentörlük programına katılım",
      "Networking etkinlikleri daveti",
    ],
  },
];

export const TIMELINE = [
  {
    date: "01 Nis 2026",
    title: "Başvurular Açılıyor",
    description: "Online başvuru formu aktif hale gelir.",
    active: true,
  },
  {
    date: "30 Nis 2026",
    title: "Başvuru Son Tarihi",
    description: "Tüm ekip başvurularının tamamlanması gereken son gün.",
    active: false,
  },
  {
    date: "10 May 2026",
    title: "Ön Seçim Sonuçları",
    description: "Seçilen ekipler e-posta ile bilgilendirilir.",
    active: false,
  },
  {
    date: "15 May — Cuma",
    title: "Açılış & Saat Başlıyor",
    description: "Açılış konuşmaları ve 48 saatlik maratonun başlangıcı. 18:00",
    active: false,
  },
  {
    date: "16 May — Cumartesi",
    title: "Geliştirme & Mentörlük",
    description:
      "Projeler üzerinde çalışma, mentör seansları ve teknik destek.",
    active: false,
  },
  {
    date: "17 May — Pazar",
    title: "Demo & Ödül Töreni",
    description: "Proje sunumları 14:00'te başlar. Ödül töreni 18:00'de.",
    active: false,
  },
];

export const JURY = [
  {
    name: "Dr. Mehmet Kaya",
    role: "Jüri Başkanı",
    org: "Kayseri BB, Bilgi İşlem Daire Başkanı",
    initials: "MK",
  },
  {
    name: "Ayşe Yıldırım",
    role: "Girişim Ekosistemi",
    org: "Erciyes Teknopark, Genel Müdür",
    initials: "AY",
  },
  {
    name: "Can Bozkurt",
    role: "Teknoloji Uzmanı",
    org: "Erciyes Üniversitesi, Bilgisayar Müh.",
    initials: "CB",
  },
  {
    name: "Selin Arslan",
    role: "Yatırımcı",
    org: "Anadolu Girişim Fonu, Kurucu Ortak",
    initials: "SA",
  },
];

export const FAQS = [
  {
    question: "Hackathon'a kimler katılabilir?",
    answer:
      "18 yaşını doldurmuş, üniversite öğrencileri ve profesyoneller katılabilir. Ekipler 2-5 kişiden oluşmalıdır. Farklı disiplinlerden katılımcıları ekibinize dahil etmenizi öneriyoruz.",
  },
  {
    question: "Katılım ücreti var mı?",
    answer:
      "Hayır, Kayseri Hackathon 2026 tamamen ücretsizdir. Yemek, içecek ve etkinlik süresince konaklama organizasyon tarafından karşılanacaktır.",
  },
  {
    question: "Projelerde hangi teknolojiler kullanılabilir?",
    answer:
      "Herhangi bir programlama dili, framework veya platform kullanabilirsiniz. Önemli olan çözümün belirlenen temalara uygun ve çalışır durumda olmasıdır.",
  },
  {
    question: "Ekip bulmakta zorlanıyorum, ne yapmalıyım?",
    answer:
      "Bireysel başvuru yapabilirsiniz. Açılış etkinliğinde ekip eşleştirme oturumu düzenlenecektir. Ayrıca Discord kanalımızda ekip arayışı paylaşabilirsiniz.",
  },
  {
    question: "Proje fikrimizi önceden hazırlayabilir miyiz?",
    answer:
      "Evet, proje fikrinizi ve araştırmanızı önceden hazırlayabilirsiniz. Ancak kodlama ve geliştirme süreci yalnızca hackathon başladığında başlamalıdır.",
  },
  {
    question: "Mentörlerle nasıl çalışacağız?",
    answer:
      "Her tema için atanmış mentörler olacaktır. Dashboard üzerinden mentör seansı rezervasyonu yapabilirsiniz. Mentörler teknik rehberlik, iş modeli ve sunum konularında destek sağlayacaktır.",
  },
  {
    question: "Değerlendirme kriterleri nelerdir?",
    answer:
      "Projeler yenilikçilik (%30), teknik uygulama (%25), kullanıcı deneyimi (%20), iş potansiyeli (%15) ve sunum kalitesi (%10) kriterlerine göre değerlendirilecektir.",
  },
  {
    question: "Etkinlik mekanına nasıl ulaşabilirim?",
    answer:
      "Kayseri Kongre Merkezi, şehir merkezinde yer almaktadır. Erkilet Havalimanı'ndan ücretsiz transfer hizmeti sağlanacaktır. Detaylı ulaşım bilgisi seçilen katılımcılara email ile gönderilecektir.",
  },
  {
    question: "Fikri mülkiyet hakları kime ait?",
    answer:
      "Hackathon süresince geliştirilen projelerin tüm fikri mülkiyet hakları ekiplere aittir. Kayseri Büyükşehir Belediyesi, projelerin tanıtımı için kullanım hakkını saklı tutar.",
  },
  {
    question: "İletişim bilgileri nelerdir?",
    answer:
      "hackathon@kayseri.bel.tr adresinden bize ulaşabilirsiniz. Sosyal medya hesaplarımızdan da anlık güncellemeleri takip edebilirsiniz: @kayserihack",
  },
];

export const SPONSORS = {
  platinum: [
    { name: "Kayseri Büyükşehir Belediyesi", logo: "KBB" },
    { name: "Erciyes Teknopark", logo: "ET" },
  ],
  gold: [
    { name: "Erciyes Üniversitesi", logo: "ERÜ" },
    { name: "Kayseri Sanayi Odası", logo: "KSO" },
    { name: "ORAN Kalkınma Ajansı", logo: "ORAN" },
  ],
  silver: [
    { name: "Kayseri Ticaret Odası", logo: "KTO" },
    { name: "HavelSan", logo: "HVL" },
    { name: "TÜBİTAK", logo: "TB" },
    { name: "Anadolu Girişim Fonu", logo: "AGF" },
  ],
};

export const SPONSOR_BENEFITS = [
  {
    tier: "Platinum",
    price: "İletişime Geçin",
    benefits: [
      "Ana sahne arkası logosu",
      "5 adet jüri koltuğu",
      "Özel tema sponsorluğu",
      "Tüm yayınlarda birincil logo",
      "Katılımcı CV havuzuna erişim",
      "Sosyal medya kampanya desteği",
    ],
  },
  {
    tier: "Gold",
    price: "İletişime Geçin",
    benefits: [
      "Sahne arkası logosu",
      "2 adet jüri koltuğu",
      "Tüm yayınlarda logo",
      "Katılımcı CV havuzuna erişim",
      "Stant alanı",
    ],
  },
  {
    tier: "Silver",
    price: "İletişime Geçin",
    benefits: [
      "Web sitesinde logo",
      "Etkinlik alanında logo",
      "Sosyal medya paylaşımı",
      "2 adet davetiye",
    ],
  },
];

export const ANNOUNCEMENTS = [
  {
    id: 1,
    title: "Başvurular Açıldı!",
    date: "01 Nis 2026",
    content:
      "Kayseri Hackathon 2026 başvuruları resmi olarak açılmıştır. Ekibinizi kurun ve hemen başvurun!",
    type: "info" as const,
  },
  {
    id: 2,
    title: "Mentör Listesi Yayınlandı",
    date: "05 Nis 2026",
    content:
      "20+ mentörümüz açıklandı! Dashboard üzerinden mentör profillerini inceleyebilirsiniz.",
    type: "success" as const,
  },
  {
    id: 3,
    title: "Yeni Tema Eklendi: Kültür & Turizm",
    date: "08 Nis 2026",
    content:
      "Kayseri'nin kültürel mirasını dijitalleştirme teması eklendi.",
    type: "info" as const,
  },
  {
    id: 4,
    title: "Workshop: Sunum Teknikleri",
    date: "12 Nis 2026",
    content:
      "Demo gününe hazırlık için online sunum teknikleri workshop'u düzenlenecek.",
    type: "warning" as const,
  },
  {
    id: 5,
    title: "Son 50 Kontenjan!",
    date: "15 Nis 2026",
    content:
      "500 katılımcı kapasitemizin büyük bölümü doldu. Başvurularınızı acele edin!",
    type: "warning" as const,
  },
];

export const MOCK_TEAM = {
  name: "KodKayseri",
  theme: "Akıllı Ulaşım",
  status: "approved" as const,
  members: [
    {
      name: "Ali Demir",
      role: "Takım Lideri",
      email: "ali@example.com",
      city: "Kayseri",
    },
    {
      name: "Zeynep Çelik",
      role: "Frontend Geliştirici",
      email: "zeynep@example.com",
      city: "Ankara",
    },
    {
      name: "Emre Yılmaz",
      role: "Backend Geliştirici",
      email: "emre@example.com",
      city: "İstanbul",
    },
    {
      name: "Fatma Korkmaz",
      role: "UI/UX Tasarımcı",
      email: "fatma@example.com",
      city: "Kayseri",
    },
  ],
};

export const MENTOR_SLOTS = [
  {
    id: 1,
    mentor: "Dr. Ahmet Şahin",
    expertise: "Yapay Zeka & Makine Öğrenmesi",
    date: "16 May 2026",
    time: "10:00 - 10:30",
    available: true,
  },
  {
    id: 2,
    mentor: "Elif Koç",
    expertise: "Mobil Uygulama Geliştirme",
    date: "16 May 2026",
    time: "11:00 - 11:30",
    available: true,
  },
  {
    id: 3,
    mentor: "Burak Özdemir",
    expertise: "Bulut Mimari & DevOps",
    date: "16 May 2026",
    time: "14:00 - 14:30",
    available: false,
  },
  {
    id: 4,
    mentor: "Gizem Arslan",
    expertise: "İş Modeli & Sunum",
    date: "16 May 2026",
    time: "15:00 - 15:30",
    available: true,
  },
];
