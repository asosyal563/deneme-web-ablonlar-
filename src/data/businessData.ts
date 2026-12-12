import heroTruckImg from '../assets/images/hero_scrap_truck_1796651291186.jpg';
import copperCableImg from '../assets/images/copper_cable_scrap_1796651290668.jpg';
import steelAluminumImg from '../assets/images/steel_aluminum_scrap_1796651291151.jpg';
import digitalScaleImg from '../assets/images/digital_scale_weighing_1796651293132.jpg';
import hotelDismantlingImg from '../assets/images/hotel_site_dismantling_1796651292332.jpg';

export type RoutePath =
  | '/'
  | '/hakkimizda'
  | '/hurda-cesitleri'
  | '/hizmet-bolgeleri'
  | '/sss'
  | '/iletisim';

export const BUSINESS_INFO = {
  brandName: 'Hurdacı Hüseyin',
  ownerName: 'Hüseyin',
  phoneDisplay: '+90 536 484 55 42',
  phoneRaw: '+905364845542',
  telHref: 'tel:+905364845542',
  whatsappNumber: '905364845542',
  whatsappBaseUrl: 'https://wa.me/905364845542',
  headquarters: 'Kundu Çıkışlı · Tüm Antalya Geneli',
  workingHours: 'Her Gün 07:00 – 22:00 (Acil Şantiye & Otel Alımları İçin 7/24 İletişim)',
};

export const IMAGES = {
  heroTruck: heroTruckImg,
  copperCable: copperCableImg,
  steelAluminum: steelAluminumImg,
  digitalScale: digitalScaleImg,
  hotelDismantling: hotelDismantlingImg,
};

export interface ScrapTypeItem {
  id: string;
  name: string;
  shortTitle: string;
  category: 'Metal' | 'Kablo & Alaşım' | 'Ekipman & Şantiye';
  description: string;
  examples: string[];
  qualityGrades: string[];
  weighingNote: string;
  image?: string;
}

export const SCRAP_TYPES: ScrapTypeItem[] = [
  {
    id: 'demir',
    name: 'Demir',
    shortTitle: 'Demir Hurdası',
    category: 'Metal',
    description:
      'İnşaat demiri artıkları, DKP sac, profil, boru, pik döküm ve şantiye demirlerini tonaj sınırı gözetmeksizin yerinden alıyoruz.',
    examples: ['İnşaat demiri & filiz', 'DKP & ekstra sac', 'Profil, I-demir ve boru', 'Makine & döküm demiri'],
    qualityGrades: ['DKP Ekstra (Temiz Sac)', '1. Sınıf İnşaat & Profil', 'Toplama & Karışık Demir'],
    weighingNote: 'Dijital kantar veya kantar fişli hassas tartım',
    image: steelAluminumImg,
  },
  {
    id: 'bakir',
    name: 'Bakır',
    shortTitle: 'Bakır Hurdası',
    category: 'Metal',
    description:
      'Soyma bakır, lama bakır, boru bakır, yanık ve kırkambar bakır çeşitlerini günlük borsa değerinden yüksek fiyat garantisiyle satın alıyoruz.',
    examples: ['Soyma & parlak bakır', 'Klima & tesisat bakır boru', 'Lama & trafo bakırı', 'Kırkambar & bobin bakır'],
    qualityGrades: ['Soyma Bakır (En Yüksek Değer)', 'Lama & Boru Bakır', 'Kırkambar / Yanık Bakır'],
    weighingNote: 'Hassas elektronik terazi ile kapıda net tartım',
    image: copperCableImg,
  },
  {
    id: 'aluminyum',
    name: 'Alüminyum',
    shortTitle: 'Alüminyum Hurdası',
    category: 'Metal',
    description:
      'Pencere/kapı doğrama profilleri, ofset matbaa kalıbı, jant, tel ve araiş alüminyumları temiz ve karışık ayrımı yaparak değerinde alıyoruz.',
    examples: ['Doğrama & profil alüminyum', 'Sert & döküm alüminyum', 'Alüminyum tel & levha', 'Jant & radyatör peteği'],
    qualityGrades: ['Temiz Boyasız Profil / Tel', 'Boyalı Doğrama & Araiş', 'Sert Döküm & Radyatör'],
    weighingNote: 'Alaşım saflığına göre yerinde şeffaf sınıflandırma',
    image: steelAluminumImg,
  },
  {
    id: 'kablo',
    name: 'Kablo',
    shortTitle: 'Kablo Hurdası',
    category: 'Kablo & Alaşım',
    description:
      'NYM, TTR, yeraltı enerji kabloları, tesisat ve zırhlı kabloları içindeki bakır veya alüminyum oranına göre en iyi fiyatla değerlendiriyoruz.',
    examples: ['Tesisat & NYM kablo', 'Yeraltı enerji & antigron', 'TTR & çok damarlı kablo', 'Tek damar & şantiye kablosu'],
    qualityGrades: ['Tek Damar Kalın Bakır Kablo', 'NYM / Antigron & TTR', 'Zırhlı Yeraltı & Alüminyum Kablo'],
    weighingNote: 'Bakır verim oranına göre anında fiyatlandırma',
    image: copperCableImg,
  },
  {
    id: 'sari-pirinc',
    name: 'Sarı / Pirinç',
    shortTitle: 'Sarı (Pirinç) Hurdası',
    category: 'Kablo & Alaşım',
    description:
      'Otel ve konut tesisatlarından çıkan musluk, batarya, vana, su saati, talaş ve çubuk sarı hurdalarını yerinden nakit alıyoruz.',
    examples: ['Batarya, musluk & vana', 'Su saati & tesisat rakoru', 'Pirinç çubuk & talaş', 'Kilit & dekoratif sarı aksam'],
    qualityGrades: ['MS-58 Çubuk & Temiz Sarı', 'Karışık Vana & Batarya', 'Sarı Talaşı & Su Saati'],
    weighingNote: 'Sarı MS-58 ve karışık sarı ayrımıyla tam değer',
  },
  {
    id: 'krom-paslanmaz',
    name: 'Krom / Paslanmaz',
    shortTitle: 'Krom & Paslanmaz',
    category: 'Kablo & Alaşım',
    description:
      'Otel endüstriyel mutfak tezgahları, kazanlar, korkuluklar ve 304/316 kalite paslanmaz çelik ekipmanları yerinden söküp alıyoruz.',
    examples: ['304 & 316 paslanmaz sac', 'Endüstriyel mutfak tezgahı', 'Paslanmaz kazan & tank', 'Krom korkuluk & boru'],
    qualityGrades: ['316 Kalite Marin / Kazan', '304 Kalite Mutfak & Boru', '430 / 201 Kalite Sac'],
    weighingNote: '304 / 316 / 430 kalite kontrolü ile net fiyat',
  },
  {
    id: 'aku',
    name: 'Akü',
    shortTitle: 'Akü Hurdası',
    category: 'Ekipman & Şantiye',
    description:
      'Otomobil, kamyon, tekne, UPS güç kaynağı ve güneş enerji sistemlerinden çıkan sulu ve kuru aküleri çevre mevzuatına uygun şekilde alıyoruz.',
    examples: ['Araç & ağır vasıta aküsü', 'UPS & jeneratör aküsü', 'Jel & solar sistem aküsü', 'Forklift traksiyoner akü'],
    qualityGrades: ['Sulu Araç & Marin Akü', 'Kuru / Jel UPS Akü', 'Forklift & Büyük Sistem Akü'],
    weighingNote: 'Adet veya kilo bazlı şeffaf tartım ve anında ödeme',
  },
  {
    id: 'klima-beyaz-esya',
    name: 'Klima / Beyaz Eşya',
    shortTitle: 'Klima & Beyaz Eşya',
    category: 'Ekipman & Şantiye',
    description:
      'Arızalı veya yenilenen split klimalar, VRF dış üniteler, chiller grupları, sanayi tipi dolaplar ve beyaz eşyaları yerinden sökümle alıyoruz.',
    examples: ['Split & VRF klima üniteleri', 'Otel chiller & fancoil', 'Sanayi tipi soğutucular', 'Çamaşır, bulaşık & kombi'],
    qualityGrades: ['VRF & Merkezi Chiller Ünitesi', 'Bakır Borulu Split Klima', 'Kombi & Beyaz Eşya'],
    weighingNote: 'Kompresör ve bakır serpantin değerini koruyan fiyat',
    image: hotelDismantlingImg,
  },
  {
    id: 'otel-santiye',
    name: 'Otel / Şantiye Hurdası',
    shortTitle: 'Otel & Şantiye Hurdası',
    category: 'Ekipman & Şantiye',
    description:
      'Kundu, Lara, Belek ve Kemer başta olmak üzere otel tadilatları ile şantiye alanlarından çıkan her türlü metal, kablo ve ekipmanı vinçli araçlarla söküp alıyoruz.',
    examples: ['Otel tadilat & yenileme sökümü', 'Chiller, kazan dairesi & pano', 'Şantiye iskelesi & kalıp', 'Çatı makası & çelik konstrüksiyon'],
    qualityGrades: ['Komple Otel Tadilat Sökümü', 'Şantiye Demir & İskele', 'Kazan Dairesi & Trafo Panosu'],
    weighingNote: 'Ücretsiz keşif, profesyonel söküm ve kantar fişli alım',
    image: hotelDismantlingImg,
  },
  {
    id: 'diger',
    name: 'Diğer',
    shortTitle: 'Diğer Metal & Elektrik Hurdaları',
    category: 'Ekipman & Şantiye',
    description:
      'Elektrik motorları, trafolar, çinko, kurşun, makine aksamları ve karma metal hurdalarınız için fotoğraf göndererek hızlı fiyat alabilirsiniz.',
    examples: ['Elektrik motoru & dinamo', 'Çinko & kurşun levha', 'Kalorifer peteği & kazan', 'Karma atölye metal hurdası'],
    qualityGrades: ['Bakır Sargılı Elektrik Motoru', 'Kurşun / Çinko / Kalay', 'Karma İşletme Hurdası'],
    weighingNote: 'WhatsApp üzerinden görsel inceleme ve anında teklif',
  },
];

export interface DistrictItem {
  name: string;
  detail: string;
  eta: string;
  vehicle: string;
}

export interface DistrictGroup {
  id: string;
  title: string;
  subtitle: string;
  dispatchWindow: string;
  districts: DistrictItem[];
}

export const SERVICE_REGIONS: DistrictGroup[] = [
  {
    id: 'kundu-merkez',
    title: 'Kundu & Doğu Merkez Hattı',
    subtitle: 'Merkez çıkış noktamız olan Kundu ve komşu mahallelerde en hızlı araç yönlendirmesi.',
    dispatchWindow: '20 – 40 dk içinde yerinde keşif ve alım',
    districts: [
      {
        name: 'Kundu',
        detail: 'Kundu merkez, siteler ve ticari işletmelerden anında alım',
        eta: '15–25 dk',
        vehicle: 'Panelvan & Kamyonet',
      },
      {
        name: 'Kundu Oteller Bölgesi',
        detail: 'Tatil köyleri ve otel tadilatları için hızlı söküm & chiller alımı',
        eta: '20–30 dk',
        vehicle: 'Vinçli Kamyon & Söküm Ekibi',
      },
      {
        name: 'Kemerağzı',
        detail: 'Konut, depo ve turizm tesislerinden adresten tartım',
        eta: '20–30 dk',
        vehicle: 'Kamyonet & Dijital Kantar',
      },
      {
        name: 'Lara',
        detail: 'Daire, iş yeri, klima ve tadilat hurdalarında hızlı ekip',
        eta: '25–35 dk',
        vehicle: 'Mobil Tartım Aracı',
      },
      {
        name: 'Güzeloba',
        detail: 'Apartman, şantiye ve dükkan hurdalarında günlük araç servisi',
        eta: '25–35 dk',
        vehicle: 'Kamyonet & Kantar',
      },
      {
        name: 'Altıntaş',
        detail: 'Yeni şantiye alanlarından demir, kablo ve iskele hurdası alımı',
        eta: '25–40 dk',
        vehicle: 'Ağır Şantiye Kamyonu',
      },
    ],
  },
  {
    id: 'antalya-merkez',
    title: 'Antalya Merkez İlçeleri',
    subtitle: 'Antalya merkezindeki 5 ana ilçenin tüm mahalle ve sanayi sitelerine günlük sevkiyat.',
    dispatchWindow: '30 – 60 dk ortalama varış süresi',
    districts: [
      {
        name: 'Muratpaşa',
        detail: 'Şehir merkezi, sanayi, iş hanları ve konut tadilatları',
        eta: '30–45 dk',
        vehicle: 'Kamyonet & Söküm Ekibi',
      },
      {
        name: 'Aksu',
        detail: 'Toptancı, tarım tesisleri, sera ve şantiye hurdaları',
        eta: '25–40 dk',
        vehicle: 'Vinçli & Açık Kasa Kamyon',
      },
      {
        name: 'Kepez',
        detail: 'Akdeniz Sanayi, Dokuma, Organize bağlantı hatları ve depolar',
        eta: '35–55 dk',
        vehicle: 'Tonajlı Nakliye Aracı',
      },
      {
        name: 'Konyaaltı',
        detail: 'Liman, Hurma, Uncalı ve sahil bandı tadilat hurdaları',
        eta: '40–60 dk',
        vehicle: 'Mobil Tartım Aracı',
      },
      {
        name: 'Döşemealtı',
        detail: 'Antalya OSB fabrikaları, villalar ve ağır sanayi hurdaları',
        eta: '45–65 dk',
        vehicle: 'Vinçli Kamyon & Konteyner',
      },
    ],
  },
  {
    id: 'dogu-bati-ilceler',
    title: 'Tüm Antalya İlçeleri (Doğu, Batı & Yayla)',
    subtitle: 'Miktar ve tonaj doğrultusunda Antalya’nın tüm ilçelerine aynı gün veya planlı araç yönlendirme.',
    dispatchWindow: 'Aynı gün araç planlaması',
    districts: [
      {
        name: 'Serik & Belek',
        detail: 'Belek otel tadilatları, golf tesisleri ve Serik tarım/sanayi alımları',
        eta: '35–50 dk',
        vehicle: 'Otel Söküm & Vinç Filosu',
      },
      {
        name: 'Manavgat',
        detail: 'Side, Sorgun ve Manavgat merkez otel ve şantiye sökümleri',
        eta: '60–80 dk',
        vehicle: 'Ağır Tonaj Kamyon',
      },
      {
        name: 'Alanya',
        detail: 'Toplu otel ekipmanı, inşaat demiri ve kablo alımları',
        eta: 'Aynı Gün',
        vehicle: 'Vinçli Kamyon & Tır',
      },
      {
        name: 'Kemer',
        detail: 'Göynük, Beldibi, Tekirova tesis ve marinalardan yerinde alım',
        eta: '55–75 dk',
        vehicle: 'Söküm Ekibi & Kamyon',
      },
      {
        name: 'Kumluca & Finike',
        detail: 'Sera demirleri, sulama boruları ve tarım tesisi hurdaları',
        eta: 'Aynı Gün',
        vehicle: 'Açık Kasa Tonajlı Araç',
      },
      {
        name: 'Kaş & Demre',
        detail: 'Butik otel, şantiye ve denizcilik metal hurdaları',
        eta: 'Planlı Günlük',
        vehicle: 'Uzun Mesafe Nakliye',
      },
      {
        name: 'Korkuteli & Elmalı',
        detail: 'Soğuk hava deposu, tarım makinesi ve fabrika sökümleri',
        eta: 'Aynı Gün',
        vehicle: 'Vinçli & Kesim Ekibi',
      },
      {
        name: 'Gazipaşa, Akseki, İbradı & Gündoğmuş',
        detail: 'Toplu hurda ve şantiye sahaları için özel araç tahsisi',
        eta: 'Planlı Sefer',
        vehicle: 'Özel Tahsisli Kamyon',
      },
    ],
  },
];

export const ALL_DISTRICTS_FLAT = [
  'Kundu',
  'Kundu Oteller Bölgesi',
  'Lara',
  'Güzeloba',
  'Altıntaş',
  'Kemerağzı',
  'Muratpaşa',
  'Aksu',
  'Kepez',
  'Konyaaltı',
  'Döşemealtı',
  'Serik',
  'Belek',
  'Manavgat',
  'Alanya',
  'Kemer',
  'Kumluca',
  'Finike',
  'Kaş',
  'Demre',
  'Elmalı',
  'Korkuteli',
  'Gazipaşa',
  'İbradı',
  'Akseki',
  'Gündoğmuş',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Antalya’nın hangi bölgelerine geliyorsunuz?',
    answer:
      'Merkez çıkış noktamız Kundu olmak üzere Lara, Güzeloba, Altıntaş, Kemerağzı, Muratpaşa, Aksu, Kepez, Konyaaltı ve Döşemealtı’nın tamamına hızlıca ulaşıyoruz. Ayrıca Serik, Belek, Manavgat, Alanya, Kemer, Kumluca, Finike, Kaş, Demre, Elmalı, Korkuteli, Gazipaşa, İbradı, Akseki ve Gündoğmuş dahil tüm Antalya ilçelerine hizmet veriyoruz.',
  },
  {
    question: 'Hurda türünü ve kilosunu seçince WhatsApp mesajı nasıl oluşuyor?',
    answer:
      'Sitemizdeki Hızlı Teklif & WhatsApp Mesaj Oluşturucu alanından hurdanızın türünü (örneğin Bakır, Demir veya Kablo), tahmini miktarını ve bulunduğunuz Antalya ilçesini seçtiğinizde sistem sizin için eksiksiz bir teklif metni hazırlar. "WhatsApp\'tan Gönder" butonuna dokunduğunuzda mesaj doğrudan +90 536 484 55 42 hattımıza hazır şekilde aktarılır; dilerseniz sohbet ekranında fotoğraf da ekleyebilirsiniz.',
  },
  {
    question: 'Yerinden hurda alımı ve araç yönlendirme için ücret alıyor musunuz?',
    answer:
      'Hayır. Adresinizden hurda alımı, keşif ve araç yönlendirme işlemlerimiz için ekstra nakliye veya servis ücreti talep etmiyoruz. Hurdanızın türü ve miktarına uygun aracımızı doğrudan kapınıza veya şantiyenize yönlendiriyoruz.',
  },
  {
    question: 'Tartım ve ödeme nasıl yapılıyor?',
    answer:
      'Tüm alımlarımızda yanımızda getirdiğimiz kalibreli dijital el/platform kantarlarını veya yüksek tonajlı yüklerde resmi kantar fişini kullanıyoruz. Tartım gözünüzün önünde şeffaf biçimde tamamlandıktan hemen sonra ödemenizi tercihinize göre anında nakit veya banka EFT/FAST yoluyla hesabınıza gerçekleştiriyoruz.',
  },
  {
    question: 'Otel ve şantiyelerden toplu hurda sökümü yapıyor musunuz?',
    answer:
      'Evet. Özellikle Kundu Oteller Bölgesi, Lara, Belek, Kemer ve Manavgat hattındaki otel yenilemeleri ile Antalya genelindeki şantiyelerde; chiller grupları, VRF klimalar, kazan daireleri, paslanmaz mutfak ekipmanları, elektrik panoları ve inşaat demirleri için uzman ekibimizle yerinde söküm ve yükleme hizmeti sunuyoruz.',
  },
  {
    question: 'Az miktardaki ev veya iş yeri hurdaları için de geliyor musunuz?',
    answer:
      'Kundu, Lara, Aksu, Muratpaşa ve merkez ilçelerde günlük güzergahımız üzerinde uygun miktardaki ev, depo veya iş yeri hurdalarınızı da yerinden teslim alıyoruz. Emin olamadığınız durumlarda WhatsApp üzerinden fotoğraf paylaşmanız yeterlidir.',
  },
  {
    question: 'Hurda fiyatları neye göre belirleniyor?',
    answer:
      'Fiyatlarımız güncel Londra Metal Borsası (LME) ve Türkiye iç piyasa hurda kurlarına paralel olarak günlük belirlenir. Hurdanın cinsi (örneğin soyma bakır ile karışık kablo farkı), temizliği ve toplam tonajı net birim fiyatı oluşturur.',
  },
];

export const PAGE_SEO: Record<RoutePath, { title: string; description: string }> = {
  '/': {
    title: 'Hurdacı Hüseyin | Antalya Yerinde Hurda Alımı & Kundu',
    description:
      'Hurdacı Hüseyin ile Antalya ve Kundu merkezli yerinde hurda alımı. Demir, bakır, kablo, alüminyum ve otel hurdalarınızı dijital kantarla tartıp anında nakit alıyoruz.',
  },
  '/hakkimizda': {
    title: 'Hakkımızda | Hurdacı Hüseyin – Antalya Güvenilir Hurdacılık',
    description:
      'Kundu çıkışlı Hurdacı Hüseyin’in dürüst esnaflık anlayışı, şeffaf dijital kantar tartımı, araç filosu ve tüm Antalya genelindeki saha tecrübesini inceleyin.',
  },
  '/hurda-cesitleri': {
    title: 'Alınan Hurda Çeşitleri | Demir, Bakır, Kablo – Hurdacı Hüseyin',
    description:
      'Antalya’da demir, bakır, alüminyum, kablo, sarı pirinç, krom, akü, klima ve otel/şantiye hurdalarınızı yüksek değerinde alıyoruz. Hızlı WhatsApp teklifi alın.',
  },
  '/hizmet-bolgeleri': {
    title: 'Antalya Hizmet Bölgelerimiz | Kundu, Lara, Merkez ve Tüm İlçeler',
    description:
      'Kundu, Lara, Güzeloba, Altıntaş, Muratpaşa, Aksu, Kepez, Konyaaltı, Belek, Manavgat, Alanya ve tüm Antalya ilçelerine hızlı hurda alım aracı yönlendirme.',
  },
  '/sss': {
    title: 'Sıkça Sorulan Sorular | Hurdacı Hüseyin Antalya',
    description:
      'Antalya yerinde hurda alımı, dijital kantar tartımı, anında nakit/EFT ödeme ve otel/şantiye sökümü hakkında sıkça sorulan sorular ve yanıtları.',
  },
  '/iletisim': {
    title: 'İletişim & Hızlı Teklif | Hurdacı Hüseyin (+90 536 484 55 42)',
    description:
      'Hurdacı Hüseyin’e tek tıkla ulaşın. Antalya geneli yerinde hurda alımı için +90 536 484 55 42 numarasını arayın veya WhatsApp ile otomatik teklif mesajı gönderin.',
  },
};
