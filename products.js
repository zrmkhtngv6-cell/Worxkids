// ============================================================
//  WORX Kids store settings and product list
//  Edit this file to add products, change prices or update
//  payment details. Both the English and Arabic pages use it.
// ============================================================

const STORE = {
  // true = show "xxxx EGP" instead of prices (real prices below are kept), except for products marked showPrice: true
  hidePrices: false,
  // WhatsApp number that receives orders (international format, digits only)
  whatsapp: '201117776327',
  // Bank account customers transfer to with InstaPay. Leave accountNumber empty to send the details on WhatsApp instead.
  bank: 'EBank',
  accountName: 'WORX',
  accountNumber: '2020302314501016',
  // Optional InstaPay payment link (starts with https://ipn.eg/...). Leave empty if you don't have one.
  instapayLink: '',
  // Delivery fees in EGP: 0 = free, null = confirmed on WhatsApp
  deliveryCairo: 0,
  deliveryOutsideCairo: null,
  // Promo codes: a fixed discount in EGP, one code per order. Only a hash of each code is stored here
  // (make one with: python3 tools/promo_hash.py CODE). Optional expires: 'YYYY-MM-DD' = last day it works.
  // The site can't tell if a code was already used: the code is written in the WhatsApp order, so check it there.
  promoCodes: [
    { amount: 2000, hash: 'fd7639f2d42a015aa3880b2261a666a3a49696ee1114803874c5c3e0e6e1b069' },
    { amount: 3000, hash: '7f0d04801a3d2f81fa9894e13ce3c92fc7bb41bc14d2458c0932790a8b7dd720' },
    { amount: 4000, hash: 'ccaa5076f8447612e6d3da9560605b8d98b8217d4bf1a516b74ead95eb692ef6' },
    { amount: 5000, hash: '968f15f1b1061fa82d8d4e7267267cb2be61e20634009af23fc4b1961a35ad36' },
    { amount: 6000, hash: 'df07e1834d985509e19f4d1032cdaf26f094760cc3bae008d187129cc209cdcf' },
    { amount: 7000, hash: '45e7de1bd708b38365a5733d7a60ee0f8a7e381794297e7af3de289aafaf3875' },
    { amount: 8000, hash: '9a4b49a55049efa1506a7574aae744e1edb609ac63ef20116c0e305d90ccd816' },
    { amount: 16000, hash: '645acbde0040c8088e3eaff8a5a8f3e5db6f74b4e7456eedd5b543b06ab50d18' },
  ],
};

// Colour options offered for every product. extra: true = custom colour; extraPrice = what it adds per item, in EGP
const COLORS = [
  { id: 'light', swatch: '#e4c38f', name: { en: 'Light wood', ar: 'خشب فاتح' } },
  { id: 'dark', swatch: '#7a4e2d', name: { en: 'Dark wood', ar: 'خشب غامق' } },
  { id: 'white', swatch: '#ffffff', name: { en: 'White', ar: 'أبيض' } },
  { id: 'black', swatch: '#1f1d1d', name: { en: 'Black', ar: 'أسود' } },
  // only: true means the colour is offered only in sections that list it in their colors
  { id: 'pink', swatch: '#f2a9b6', only: true, name: { en: 'Pink', ar: 'وردي' } },
  { id: 'blue', swatch: '#5b8bb8', only: true, name: { en: 'Blue', ar: 'أزرق' } },
  { id: 'custom', swatch: 'conic-gradient(#ff6b5b, #ffc23d, #3cc79a, #4cb4e7, #a48cf0, #ff6b5b)', extra: true, extraPrice: 500, name: { en: 'Custom colour', ar: 'لون حسب الطلب' } },
];

// Shop sections, in the order they appear. Each section has a picture in assets/img/products/.
//   menu: true also puts the section in the menu under the logo
//   colors: [...] sets which colours the section's products come in (default: every colour without only: true)
//   photo: the photo in the round category icon (default: the section's first product photo)
//   short: a short name for the round category icons under the menu
//   furniture: true also lists it under "Ready-made kids' furniture" in the Kids' Rooms area
const SECTIONS = [
  { id: 'shelves', photo: 'house-of-books-room.jpg', short: { en: 'Shelves', ar: 'رفوف' }, img: 'bookshelf.svg', menu: true, furniture: true, name: { en: 'Shelves & Bookcases', ar: 'رفوف ومكتبات' } },
  { id: 'beds', photo: 'dreamland-floor-bed-room.jpg', short: { en: 'Beds', ar: 'سراير' }, img: 'house-bed.svg', menu: true, furniture: true, name: { en: "Kids' Beds", ar: 'سراير أطفال' } },
  { id: 'wardrobes', photo: 'montessori-wardrobe-room.jpg', short: { en: 'Wardrobes', ar: 'دواليب' }, img: 'wardrobe.svg', menu: true, furniture: true, name: { en: 'Wardrobes & Changing Tables', ar: 'دواليب وترابيزات تغيير' } },
  { id: 'kitchens', photo: 'cottage-kitchen-room.jpg', short: { en: 'Play Kitchens', ar: 'مطابخ لعب' }, img: 'play-kitchen.svg', menu: true, colors: ['light', 'dark', 'white', 'pink', 'blue', 'custom'], name: { en: 'Play Kitchens & Play Shops', ar: 'مطابخ ومحلات لعب' } },
  { id: 'climbing', photo: 'climb-slide-set-room.jpg', short: { en: 'Climbing', ar: 'ألعاب التسلق' }, img: 'climbing-triangle.svg', menu: true, name: { en: 'Climbing Sets, Arches & Rockers', ar: 'ألعاب التسلق والأقواس والهزازات' } },
  { id: 'baby', short: { en: 'Baby Toys', ar: 'ألعاب الرضع' }, img: 'baby-toys.svg', name: { en: 'Baby & Toddler Wooden Toys', ar: 'ألعاب خشبية للرضع والأطفال الصغار' } },
  { id: 'tables', short: { en: 'Tables & Chairs', ar: 'طاولات وكراسي' }, img: 'table-chairs.svg', name: { en: "Kids' Tables, Chairs & Easels", ar: 'طاولات وكراسي وحوامل رسم للأطفال' } },
];

// One entry per product.
//   id     short unique name (letters and dashes), never change it once orders exist
//   section  id of the section it belongs to (see SECTIONS)
//   price  in EGP, e.g. 4500. Use null to show "Price on request" (no add-to-cart button)
//   showPrice  true = show this product's real price even while STORE.hidePrices is on
//   oldPrice  optional, shown crossed out next to the price for a sale
//   badge  optional label on the photo, e.g. { en: 'New', ar: 'جديد' }
//   images photos in assets/img/products/ (square photos look best). The first is the main photo,
//          the second shows when hovering, and all of them appear in the product details.
//   colorImages optional photos per colour, e.g. { dark: 'x-dark.jpg', white: 'x-white.jpg' }: shown when that colour is picked
//   desc   short text for the product card
//   long   optional longer text for the product details window
//   details optional bullet points (size, material...) for the product details window
const PRODUCTS = [
  {
    id: 'fish-shelf', section: 'shelves', price: 1680, showPrice: true,
    images: ['fish-shelf.jpg', 'fish-shelf-wall.jpg', 'fish-shelf-size.jpg'],
    colorImages: { dark: 'fish-shelf-dark.jpg', black: 'fish-shelf-black.jpg', white: 'fish-shelf-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Fish Shelf', ar: 'رف السمكة' },
    desc: {
      en: 'A playful wooden fish that holds books, toys and baby essentials. Stand it on the floor or hang it on the wall.',
      ar: 'سمكة خشبية مرحة تحمل الكتب والألعاب وأغراض الرضيع. ضعها واقفة على الأرض أو علّقها على الحائط.',
    },
    long: {
      en: "Bring a little ocean magic into your child's room. The Fish Shelf is made from MDF, sanded smooth and shaped like a friendly fish: a pointed head, curved half-moon shelves for ribs and a tail that keeps it steady. Stand it up as a mini bookcase for picture books and favourite toys, or hang it on the wall above the crib for baby essentials. Storage and decoration in one, it suits any nursery or playroom.",
      ar: 'أضف لمسة من سحر البحر إلى غرفة طفلك. رف السمكة مصنوع من MDF بسطح ناعم، ومصمم على شكل سمكة لطيفة: رأس مدبب، ورفوف نصف دائرية كأنها الضلوع، وذيل يثبته بأمان. ضعه واقفاً كمكتبة صغيرة لكتب القصص والألعاب المفضلة، أو علّقه على الحائط فوق سرير الطفل لأغراض الرضيع. يجمع بين التخزين والديكور ويناسب أي غرفة أطفال أو غرفة لعب.',
    },
    details: {
      en: ['Size (standing): 65 cm tall × 24.5 cm wide', 'Wood: MDF', '4 curved shelves for books, toys and little treasures', 'Use it standing on the floor or mounted on the wall', 'Free delivery in Cairo'],
      ar: ['المقاس (واقف): ارتفاع 65 سم × عرض 24.5 سم', 'الخشب: MDF', '4 رفوف منحنية للكتب والألعاب والأشياء الصغيرة', 'يُستخدم واقفاً على الأرض أو معلقاً على الحائط', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    id: 'house-of-books', section: 'shelves', price: 1680, showPrice: true,
    images: ['house-of-books.jpg', 'house-of-books-room.jpg', 'house-of-books-size.jpg'],
    colorImages: { dark: 'house-of-books-dark.jpg', black: 'house-of-books-black.jpg', white: 'house-of-books-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'House of Books', ar: 'بيت الكتب' },
    desc: {
      en: "A little wooden house for your child's favourite books. Covers face forward so they can pick their own story, and the handle makes it easy to carry around.",
      ar: 'بيت خشبي صغير لكتب طفلك المفضلة. الكتب تظهر بأغلفتها للأمام ليختار قصته بنفسه، والمقبض يجعل نقله سهلاً.',
    },
    long: {
      en: "Make story time a habit with the House of Books. Shaped like a little house with window cut-outs and a playful scalloped edge, it keeps picture books facing forward so even the smallest readers can see the covers and choose their own story. Two compartments hold books at the front and toys or more books at the back, and the wooden handle on top makes it easy to carry from the bedroom to the living room. Made from MDF with rounded, child-safe edges, it sits on the floor right at your child's height.",
      ar: 'اجعل وقت القصة عادة يومية مع بيت الكتب. مصمم على شكل بيت صغير بنوافذ مفرغة وحافة متموجة مرحة، ويحفظ كتب الصور بأغلفتها للأمام ليرى حتى أصغر القراء الأغلفة ويختاروا قصتهم بأنفسهم. يحتوي على قسمين: الكتب في الأمام والألعاب أو مزيد من الكتب في الخلف، والمقبض الخشبي في الأعلى يسهّل نقله من غرفة النوم إلى غرفة المعيشة. مصنوع من MDF بحواف دائرية آمنة للأطفال، ويوضع على الأرض بارتفاع طفلك تماماً.',
    },
    details: {
      en: ['Size: 31.5 cm wide × 19.7 cm deep × 29.3 cm tall', 'Wood: MDF', 'Two compartments for books and small toys', 'Front-facing books at your child\'s height', 'Wooden carry handle', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 31.5 سم × عمق 19.7 سم × ارتفاع 29.3 سم', 'الخشب: MDF', 'قسمان للكتب والألعاب الصغيرة', 'الكتب بواجهة أمامية بارتفاع طفلك', 'مقبض خشبي للحمل', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    id: 'wave-shelf', section: 'shelves', price: 1120, showPrice: true,
    images: ['wave-shelf.jpg', 'wave-shelf-room.jpg', 'wave-shelf-size.jpg'],
    colorImages: { dark: 'wave-shelf-dark.jpg', black: 'wave-shelf-black.jpg', white: 'wave-shelf-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Wave Shelf', ar: 'رف الموجة' },
    desc: {
      en: 'A wall shelf with a playful wave edge that shows off books with their covers facing out. Hang it low so little hands can reach.',
      ar: 'رف حائط بحافة متموجة مرحة يعرض الكتب بأغلفتها للأمام. علّقه منخفضاً لتصل إليه الأيدي الصغيرة.',
    },
    long: {
      en: "Turn your child's wall into a little library. The Wave Shelf holds picture books with their covers facing out, so children can spot their favourite story and pick it themselves, while the gentle wave along the front rail keeps books in place and adds a playful touch. Hang it low for toddlers to reach, or line up two or three for a full reading wall. It's just as lovely for displaying small toys, figures and treasures. Made from beech wood with smooth, rounded corners.",
      ar: 'حوّل حائط غرفة طفلك إلى مكتبة صغيرة. رف الموجة يحمل كتب الصور بأغلفتها للأمام، ليرى الأطفال قصتهم المفضلة ويختاروها بأنفسهم، بينما تحافظ الموجة الهادئة على الحافة الأمامية على ثبات الكتب وتضيف لمسة مرحة. علّقه منخفضاً ليصل إليه الصغار، أو ضع رفين أو ثلاثة بجانب بعض لحائط قراءة كامل. ويناسب أيضاً لعرض الألعاب الصغيرة والمجسمات والكنوز الصغيرة. مصنوع من الخشب الطبيعي بزوايا ناعمة ودائرية.',
    },
    details: {
      en: ['Price is for one shelf', 'Size: 41 cm long × 8 cm deep × 10 cm tall', 'Wave-edged front rail (5 cm) keeps books in place', 'Front-facing display for books, toys and figures', 'Wall-mounted: hang it at your child\'s height', 'Wood: Beech wood', 'Free delivery in Cairo'],
      ar: ['السعر لرف واحد', 'المقاس: طول 41 سم × عمق 8 سم × ارتفاع 10 سم', 'حافة أمامية متموجة (5 سم) تحافظ على ثبات الكتب', 'عرض أمامي للكتب والألعاب والمجسمات', 'يُعلّق على الحائط بارتفاع طفلك', 'الخشب: خشب زان', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    id: 'textile-bookshelf', section: 'shelves', price: 2800, showPrice: true,
    images: ['textile-bookshelf.jpg', 'textile-bookshelf-room.jpg', 'textile-bookshelf-size.jpg'],
    colorImages: { dark: 'textile-bookshelf-dark.jpg', black: 'textile-bookshelf-black.jpg', white: 'textile-bookshelf-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Textile Book Shelves', ar: 'رفوف الكتب القماشية' },
    desc: {
      en: 'A tall book display with soft fabric slings that keep every cover in view, so little readers can see all their books and choose their own.',
      ar: 'مكتبة عرض طويلة بجيوب قماشية ناعمة تُظهر غلاف كل كتاب، ليرى الصغار كل كتبهم ويختاروا بأنفسهم.',
    },
    long: {
      en: "Give your child's books a home they can't wait to explore. The Textile Book Shelves have tiered slings of soft, cream-coloured fabric stretched across a beech wood frame, so every book faces forward and every cover is easy to see. The lower slings sit right at a toddler's reach, the fabric is gentle on book corners and little fingers, and the angled frame stands steady on the floor. It holds a whole collection of picture books in a small space, perfect for a bedroom, playroom or reading corner.",
      ar: 'امنح كتب طفلك مكاناً يتشوق لاكتشافه. رفوف الكتب القماشية فيها جيوب متدرجة من القماش الناعم بلون كريمي مشدودة على إطار من الخشب الطبيعي، فيظهر كل كتاب بواجهته ويسهل رؤية كل غلاف. الجيوب السفلية في متناول الأطفال الصغار، والقماش لطيف على أطراف الكتب والأصابع الصغيرة، والإطار المائل ثابت على الأرض. تتسع لمجموعة كاملة من كتب الصور في مساحة صغيرة، ومثالية لغرفة النوم أو غرفة اللعب أو ركن القراءة.',
    },
    details: {
      en: ['Size: 53 cm wide × 30 cm deep × 79 cm tall', 'Tiered fabric slings keep every cover facing forward', 'Soft cream fabric, gentle on books and little fingers', 'Wood: Beech wood', 'Holds a whole book collection in a small space', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 53 سم × عمق 30 سم × ارتفاع 79 سم', 'جيوب قماشية متدرجة تُظهر كل غلاف للأمام', 'قماش كريمي ناعم لطيف على الكتب والأصابع الصغيرة', 'الخشب: خشب زان', 'تتسع لمجموعة كتب كاملة في مساحة صغيرة', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    id: 'safari-car-bed', section: 'beds', price: 16800,
    images: ['safari-car-bed.jpg', 'safari-car-bed-room.jpg', 'safari-car-bed-size.jpg'],
    colorImages: { dark: 'safari-car-bed-dark.jpg', black: 'safari-car-bed-black.jpg', white: 'safari-car-bed-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Safari Car Bed', ar: 'سرير سيارة السفاري' },
    desc: {
      en: 'A wooden safari car bed for little explorers. Low to the floor with high sides, so they can climb in by themselves and sleep safely.',
      ar: 'سرير خشبي على شكل سيارة سفاري للمستكشفين الصغار. قريب من الأرض بجوانب عالية، ليصعدوا بأنفسهم وينامون بأمان.',
    },
    long: {
      en: "Bedtime becomes an adventure in the Safari Car Bed. Built like an off-road explorer's car, with big round wheels, window cut-outs, a front grille and headlights, it turns the move to a big-kid bed into something your child can't wait for. It sits low to the floor so toddlers can climb in and out on their own, and the high sides keep them safely tucked in through the night. Made from smooth, sturdy Aro blockboard, it fits a standard 80 × 190 cm mattress and has room for years of bedtime stories, pretend safaris and sweet dreams.",
      ar: 'يصبح وقت النوم مغامرة مع سرير سيارة السفاري. مصمم مثل سيارة المستكشفين في البرية، بعجلات كبيرة دائرية ونوافذ مفرغة وشبكة أمامية ومصابيح، ليجعل الانتقال إلى سرير الكبار شيئاً ينتظره طفلك بشوق. السرير قريب من الأرض ليصعد الصغار وينزلوا بأنفسهم، والجوانب العالية تحافظ عليهم بأمان طوال الليل. مصنوع من كونتر أرو ناعم ومتين، ويناسب مرتبة قياسية 80 × 190 سم، ويتسع لسنوات من حكايات قبل النوم ورحلات السفاري الخيالية والأحلام الجميلة.',
    },
    details: {
      en: ['Size: 207 cm long × 94 cm wide × 52 cm tall', 'Fits an 80 × 190 cm mattress (mattress not included)', 'Low to the floor, so toddlers can climb in by themselves', '35 cm high sides keep little ones safely in bed', 'Car details: wheels, windows, grille and headlights', 'Wood: Aro blockboard', 'Free delivery in Cairo'],
      ar: ['المقاس: طول 207 سم × عرض 94 سم × ارتفاع 52 سم', 'يناسب مرتبة 80 × 190 سم (المرتبة غير مشمولة)', 'قريب من الأرض ليصعد الصغار بأنفسهم', 'جوانب بارتفاع 35 سم تحافظ على الطفل بأمان في السرير', 'تفاصيل السيارة: عجلات ونوافذ وشبكة أمامية ومصابيح', 'الخشب: كونتر أرو', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    id: 'cozy-house-bed', section: 'beds', price: 21000,
    images: ['cozy-house-bed.jpg', 'cozy-house-bed-pink.jpg', 'cozy-house-bed-green.jpg', 'cozy-house-bed-size.jpg'],
    colorImages: { light: 'cozy-house-bed-light.jpg', dark: 'cozy-house-bed-dark.jpg', black: 'cozy-house-bed-black.jpg', white: 'cozy-house-bed-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Cozy House Bed', ar: 'سرير البيت الدافئ' },
    desc: {
      en: 'A Montessori-style floor bed with a house-shaped roof and safety rails all around. Low enough for little ones to climb in and out on their own.',
      ar: 'سرير أرضي بأسلوب مونتيسوري بسقف على شكل بيت وسور حماية من كل الجهات. منخفض ليصعد الصغار وينزلوا بأنفسهم.',
    },
    long: {
      en: "Give your child a little house of their own. The Cozy House Bed sits low to the floor in the Montessori style, so toddlers can climb in and out by themselves, while rails on every side keep them safe through the night. A front opening makes getting in easy, and the house-shaped roof frame is perfect for bunting, fairy lights or a soft canopy, so you can make it truly theirs. Made from beech wood with a slatted base, it is a bed your child can grow with from toddler years well into childhood.",
      ar: 'امنح طفلك بيتاً صغيراً خاصاً به. سرير البيت الدافئ قريب من الأرض على طريقة مونتيسوري، ليصعد الصغار وينزلوا بأنفسهم، بينما يحافظ السور من كل الجهات على أمانهم طوال الليل. فتحة أمامية تسهّل الدخول، وإطار السقف على شكل بيت مثالي لتعليق الزينة أو الإضاءة أو قماش الناموسية، لتجعله خاصاً بطفلك تماماً. مصنوع من خشب الزان بقاعدة من الشرائح الخشبية، سرير يكبر معه طفلك من سنوات الطفولة الأولى وما بعدها.',
    },
    details: {
      en: ['Size: 195 cm long × 98 cm wide × 146 cm tall', 'Fits a 90 × 190 cm mattress (mattress not included)', 'Low Montessori floor bed with a slatted base', 'Safety rails on all sides, with an opening to climb in and out', 'House-shaped roof frame, ready for bunting, lights or a canopy', 'Wood: Beech wood', 'Free delivery in Cairo'],
      ar: ['المقاس: طول 195 سم × عرض 98 سم × ارتفاع 146 سم', 'يناسب مرتبة 90 × 190 سم (المرتبة غير مشمولة)', 'سرير أرضي منخفض بأسلوب مونتيسوري بقاعدة من الشرائح الخشبية', 'سور حماية من كل الجهات مع فتحة للصعود والنزول', 'إطار سقف على شكل بيت جاهز للزينة أو الإضاءة أو الناموسية', 'الخشب: خشب زان', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    id: 'dreamland-floor-bed', section: 'beds', price: 16800,
    images: ['dreamland-floor-bed.jpg', 'dreamland-floor-bed-room.jpg', 'dreamland-floor-bed-size.jpg'],
    colorImages: { dark: 'dreamland-floor-bed-dark.jpg', black: 'dreamland-floor-bed-black.jpg', white: 'dreamland-floor-bed-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Dreamland Floor Bed', ar: 'سرير أرض الأحلام' },
    desc: {
      en: 'A big, low Montessori floor bed with safety rails all around. Roomy enough for siblings, sleepovers or a parent at bedtime.',
      ar: 'سرير أرضي كبير ومنخفض بأسلوب مونتيسوري بسور حماية من كل الجهات. واسع للإخوة أو للضيوف أو لأحد الوالدين وقت النوم.',
    },
    long: {
      en: "The Dreamland Floor Bed gives little ones plenty of room to sleep, play and grow. It sits just above the floor in the Montessori style, so children can climb in and out by themselves, while rails on every side keep them safely tucked in. An opening at the front makes getting in easy. At almost a metre and a half wide, it's spacious enough for two siblings to share, for sleepovers, or for a parent to lie down for bedtime stories. Made from beech wood, it brings a calm, warm feel to any kids' room.",
      ar: 'سرير أرض الأحلام يمنح الصغار مساحة واسعة للنوم واللعب والنمو. يرتفع قليلاً عن الأرض على طريقة مونتيسوري، ليصعد الأطفال وينزلوا بأنفسهم، بينما يحافظ السور من كل الجهات على أمانهم. فتحة في الأمام تسهّل الدخول. بعرض يقارب متراً ونصف، يتسع لأخوين معاً أو للضيوف أو لأحد الوالدين وقت حكايات قبل النوم. مصنوع من خشب الزان، ويضيف إحساساً هادئاً ودافئاً لأي غرفة أطفال.',
    },
    details: {
      en: ['Size: 197 cm long × 146 cm wide × 50 cm tall', 'Fits a 140 × 190 cm mattress (mattress not included)', 'Low Montessori floor bed, just 8 cm off the floor', 'Safety rails on all sides, with an opening to climb in and out', 'Roomy enough for siblings or a parent at bedtime', 'Wood: Beech wood', 'Free delivery in Cairo'],
      ar: ['المقاس: طول 197 سم × عرض 146 سم × ارتفاع 50 سم', 'يناسب مرتبة 140 × 190 سم (المرتبة غير مشمولة)', 'سرير أرضي منخفض بأسلوب مونتيسوري، يرتفع 8 سم فقط عن الأرض', 'سور حماية من كل الجهات مع فتحة للصعود والنزول', 'واسع للإخوة أو لأحد الوالدين وقت النوم', 'الخشب: خشب زان', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    id: 'little-nest-cot', section: 'beds', price: 11200,
    images: ['little-nest-cot.jpg', 'little-nest-cot-room.jpg', 'little-nest-cot-size.jpg'],
    colorImages: { dark: 'little-nest-cot-dark.jpg', black: 'little-nest-cot-black.jpg', white: 'little-nest-cot-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Little Nest Cot', ar: 'سرير العش الصغير' },
    desc: {
      en: 'A warm wooden baby cot with rounded rails and two big storage drawers underneath, keeping everything your baby needs close at hand.',
      ar: 'سرير خشبي دافئ للرضيع بقضبان دائرية ودرجين كبيرين للتخزين أسفله، ليبقى كل ما يحتاجه طفلك في متناول يدك.',
    },
    long: {
      en: "Welcome your baby home to the Little Nest Cot. Its sturdy wooden end panels and smooth, rounded rails create a calm, cosy space for sleep, and you can see your little one clearly from every side. Underneath, two deep drawers glide out to hold nappies, blankets, sheets and tiny clothes, so the nursery stays tidy and everything you need is right where you are. With its warm honey-toned wood and clean, simple lines, it fits beautifully into any nursery.",
      ar: 'استقبل طفلك في البيت مع سرير العش الصغير. ألواحه الخشبية المتينة على الجانبين وقضبانه الدائرية الناعمة تصنع مساحة هادئة ودافئة للنوم، وتستطيع رؤية طفلك بوضوح من كل الجهات. وفي الأسفل درجان عميقان ينزلقان بسهولة لحفظ الحفاضات والبطانيات والملايات والملابس الصغيرة، لتبقى غرفة الطفل مرتبة وكل ما تحتاجه بجانبك. بلون الخشب العسلي الدافئ وخطوطه البسيطة الأنيقة، يناسب أي غرفة أطفال.',
    },
    details: {
      en: ['Size: 140 cm long × 70 cm wide × 85 cm tall', 'Two large storage drawers underneath (30 cm high)', 'Smooth, rounded rails with clear views of your baby', 'Wood: Aro blockboard and beech wood', 'Mattress not included', 'Free delivery in Cairo'],
      ar: ['المقاس: طول 140 سم × عرض 70 سم × ارتفاع 85 سم', 'درجان كبيران للتخزين أسفل السرير (ارتفاع 30 سم)', 'قضبان دائرية ناعمة تتيح رؤية طفلك بوضوح', 'الخشب: كونتر أرو وخشب زان', 'المرتبة غير مشمولة', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    id: 'rainbow-arch-cot', section: 'beds', price: 12600,
    images: ['rainbow-arch-cot.jpg', 'rainbow-arch-cot-room.jpg', 'rainbow-arch-cot-size.jpg'],
    colorImages: { dark: 'rainbow-arch-cot-dark.jpg', black: 'rainbow-arch-cot-black.jpg', white: 'rainbow-arch-cot-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Rainbow Arch Cot', ar: 'سرير قوس قزح' },
    desc: {
      en: 'A dreamy wooden baby cot with soft rainbow-arched ends and rounded spindles all around, for peaceful nights in a beautiful nursery.',
      ar: 'سرير خشبي حالم للرضيع بأطراف مقوسة كقوس قزح وقضبان دائرية من كل الجهات، لليالٍ هادئة في غرفة طفل جميلة.',
    },
    long: {
      en: "Let your baby drift off under a little wooden rainbow. The Rainbow Arch Cot has gently curved, arch-shaped ends and smooth, rounded spindles on every side, so air flows freely and you can always see your little one. The tall ends give the nursery a soft, dreamy look, while the sturdy frame and steady legs keep everything safe and secure. Made from beech wood with a warm, honey-toned finish, it's a timeless piece that makes any nursery feel calm and cosy.",
      ar: 'دع طفلك ينام تحت قوس قزح خشبي صغير. سرير قوس قزح بأطراف مقوسة بانحناء ناعم وقضبان دائرية ملساء من كل الجهات، ليتدفق الهواء بحرية وتستطيع رؤية طفلك دائماً. الأطراف العالية تمنح غرفة الطفل مظهراً ناعماً وحالماً، بينما يحافظ الإطار المتين والأرجل الثابتة على الأمان. مصنوع من خشب الزان بلون عسلي دافئ، قطعة كلاسيكية تجعل أي غرفة أطفال هادئة ودافئة.',
    },
    details: {
      en: ['Size: 140 cm long × 70 cm wide × 110 cm tall', 'Side rails 85 cm high', 'Rainbow-arched ends with rounded spindles', 'Open spindles all around for airflow and clear views', 'Wood: Beech wood', 'Mattress not included', 'Free delivery in Cairo'],
      ar: ['المقاس: طول 140 سم × عرض 70 سم × ارتفاع 110 سم', 'ارتفاع الجوانب 85 سم', 'أطراف مقوسة كقوس قزح بقضبان دائرية', 'قضبان مفتوحة من كل الجهات لتهوية جيدة ورؤية واضحة', 'الخشب: خشب زان', 'المرتبة غير مشمولة', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    id: 'wavy-cloud-cot', section: 'beds', price: 11900,
    images: ['wavy-cloud-cot.jpg', 'wavy-cloud-cot-room.jpg', 'wavy-cloud-cot-size.jpg'],
    colorImages: { dark: 'wavy-cloud-cot-dark.jpg', black: 'wavy-cloud-cot-black.jpg', white: 'wavy-cloud-cot-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Wavy Cloud Cot', ar: 'سرير الغيمة المتموجة' },
    desc: {
      en: 'A soft, light-wood baby cot with playful wavy edges and a big pull-out storage drawer underneath for blankets, sheets and baby clothes.',
      ar: 'سرير رضيع من الخشب الفاتح بحواف متموجة مرحة ودرج تخزين كبير أسفله للبطانيات والملايات وملابس الطفل.',
    },
    long: {
      en: "Bring a touch of whimsy to the nursery with the Wavy Cloud Cot. Gentle wave-shaped edges run along the base and drawer, while thick rounded corner posts and smooth spindles give it a soft, friendly look. Underneath, a wide pull-out drawer with dividers keeps blankets, sheets and tiny clothes neatly organised and always within reach. Made in light beech wood, it brings a calm, airy feel to the room and gives your baby a safe, cosy place to sleep and play.",
      ar: 'أضف لمسة من المرح إلى غرفة الطفل مع سرير الغيمة المتموجة. حواف ناعمة على شكل أمواج تمتد على القاعدة والدرج، بينما تمنحه الأعمدة الدائرية السميكة في الأركان والقضبان الملساء مظهراً ناعماً ولطيفاً. وفي الأسفل درج واسع بفواصل يحفظ البطانيات والملايات والملابس الصغيرة مرتبة وفي متناول يدك دائماً. مصنوع من الخشب الطبيعي الفاتح، يمنح الغرفة إحساساً هادئاً ومنعشاً، ويوفر لطفلك مكاناً آمناً ودافئاً للنوم واللعب.',
    },
    details: {
      en: ['Size: 140 cm long × 75 cm wide × 95 cm tall', 'Large pull-out storage drawer (20 cm high) with dividers', 'Playful wave-shaped edges on the base and drawer', 'Rounded corner posts and smooth spindles', 'Wood: Beech wood', 'Mattress not included', 'Free delivery in Cairo'],
      ar: ['المقاس: طول 140 سم × عرض 75 سم × ارتفاع 95 سم', 'درج تخزين كبير منزلق (ارتفاع 20 سم) بفواصل', 'حواف مرحة على شكل أمواج على القاعدة والدرج', 'أعمدة أركان دائرية وقضبان ملساء', 'الخشب: خشب زان', 'المرتبة غير مشمولة', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    id: 'zoo-toy-keeper', section: 'shelves', price: 1680, showPrice: true,
    images: ['zoo-toy-keeper.jpg', 'zoo-toy-keeper-room.jpg', 'zoo-toy-keeper-size.jpg'],
    colorImages: { dark: 'zoo-toy-keeper-dark.jpg', black: 'zoo-toy-keeper-black.jpg', white: 'zoo-toy-keeper-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Zoo Toy Keeper', ar: 'حديقة الألعاب' },
    desc: {
      en: "A tall wooden 'zoo' for soft toys, with an \"OUR ZOO\" sign on top. Tidying up becomes a game: just put the animals back in their enclosure.",
      ar: 'حديقة حيوانات خشبية طويلة للألعاب المحشوة، مع لافتة "OUR ZOO" في الأعلى. يصبح الترتيب لعبة: فقط أعد الحيوانات إلى بيتها.',
    },
    long: {
      en: "Every stuffed animal needs a home, and the Zoo Toy Keeper turns a pile of plush toys into a proud little zoo. A tall natural-wood frame with soft cord bars holds dozens of teddies, bunnies and dinosaurs, keeping them off the floor yet always on display. Children can see every friend and pull one out through the bars or from the open top, then pop it back in at tidy-up time. The hanging \"OUR ZOO\" sign adds a playful finishing touch, and the slim footprint means it fits neatly into a corner of any bedroom or playroom.",
      ar: 'كل لعبة محشوة تحتاج بيتاً، وحديقة الألعاب تحوّل كومة الدمى إلى حديقة حيوانات صغيرة رائعة. إطار طويل من الخشب الطبيعي بقضبان من الحبال الناعمة يتسع لعشرات الدببة والأرانب والديناصورات، فيبعدها عن الأرض ويعرضها دائماً. يرى الأطفال كل أصدقائهم ويخرجون أي لعبة من بين القضبان أو من الفتحة العلوية، ثم يعيدونها وقت الترتيب. لافتة "OUR ZOO" المعلقة تضيف لمسة مرحة، ومساحتها الصغيرة تجعلها مناسبة لأي ركن في غرفة النوم أو غرفة اللعب.',
    },
    details: {
      en: ['Size: 60 cm wide × 47 cm deep × 161 cm tall', 'Holds a big collection of soft toys', 'Soft cord bars: toys stay in view and are easy to reach', 'Open top for quick tidying', 'Hanging "OUR ZOO" wooden sign included', 'Wood: Pine wood (mosky)', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 60 سم × عمق 47 سم × ارتفاع 161 سم', 'تتسع لمجموعة كبيرة من الألعاب المحشوة', 'قضبان من الحبال الناعمة: الألعاب ظاهرة وسهلة الوصول', 'فتحة علوية للترتيب السريع', 'لافتة خشبية معلقة "OUR ZOO" مشمولة', 'الخشب: خشب موسكي', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'montessori-wardrobe', section: 'wardrobes', price: 14000,
    images: ['montessori-wardrobe.jpg', 'montessori-wardrobe-room.jpg', 'montessori-wardrobe-size.jpg'],
    colorImages: { dark: 'montessori-wardrobe-dark.jpg', black: 'montessori-wardrobe-black.jpg', white: 'montessori-wardrobe-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Montessori Open Wardrobe', ar: 'دولاب مونتيسوري المفتوح' },
    desc: {
      en: 'A child-height open wardrobe with a hanging rail, a shelf, three cubbies and a big drawer, so little ones can choose their own clothes and put them away.',
      ar: 'دولاب مفتوح بارتفاع الطفل فيه عمود تعليق ورف وثلاثة أقسام ودرج كبير، ليختار الصغار ملابسهم بأنفسهم ويعيدوها إلى مكانها.',
    },
    long: {
      en: "Help your child get dressed all by themselves. The Montessori Open Wardrobe is built at a child's height, so everything is in view and within easy reach. Hang shirts and jackets on the wooden rail, fold sweaters on the wide shelf, sort trousers, pyjamas and shoes into the three cubbies, and keep toys or extra clothes in the deep pull-out drawer below. With no doors to struggle with and smooth, rounded edges, it builds independence and makes tidy-up time easy. Finished in warm wood tones, it brings a calm, orderly feel to any kids' room.",
      ar: 'ساعد طفلك على ارتداء ملابسه بنفسه. دولاب مونتيسوري المفتوح مصمم بارتفاع الطفل، فيكون كل شيء ظاهراً وفي متناول يده. علّق القمصان والجواكت على العمود الخشبي، ورتّب البلوفرات على الرف الواسع، ونظّم البناطيل والبيجامات والأحذية في الأقسام الثلاثة، واحفظ الألعاب أو الملابس الإضافية في الدرج العميق بالأسفل. بلا أبواب صعبة الفتح وبحواف ناعمة ودائرية، يعزز الاستقلالية ويجعل وقت الترتيب سهلاً. بتشطيب بلون الخشب الدافئ، ويضيف إحساساً هادئاً ومنظماً لأي غرفة أطفال.',
    },
    details: {
      en: ['Size: 80 cm wide × 40 cm deep × 130 cm tall', 'Hanging rail with 75 cm of space for clothes', 'Wide shelf plus three 25 cm cubbies', 'Deep pull-out drawer (18 cm) with an easy finger grip', 'Open design at a child\'s height, no doors', 'Wood: Aro blockboard', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 80 سم × عمق 40 سم × ارتفاع 130 سم', 'عمود تعليق بمساحة 75 سم للملابس', 'رف واسع وثلاثة أقسام بارتفاع 25 سم', 'درج عميق منزلق (18 سم) بمقبض سهل', 'تصميم مفتوح بارتفاع الطفل بدون أبواب', 'الخشب: كونتر أرو', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'scallop-wardrobe', section: 'wardrobes', price: 16800,
    images: ['scallop-wardrobe.jpg', 'scallop-wardrobe-room.jpg', 'scallop-wardrobe-size.jpg'],
    colorImages: { dark: 'scallop-wardrobe-dark.jpg', black: 'scallop-wardrobe-black.jpg', white: 'scallop-wardrobe-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Scallop Wardrobe', ar: 'دولاب الحواف المتموجة' },
    desc: {
      en: 'A charming two-door wardrobe with a scalloped base and turned wooden legs, plus two drawers for everything little ones own.',
      ar: 'دولاب ساحر ببابين وقاعدة بحواف متموجة وأرجل خشبية مخروطة، مع درجين لكل أغراض الصغار.',
    },
    long: {
      en: "Give your child's clothes a beautiful home with the Scallop Wardrobe. Two tall doors open onto plenty of space for hanging and folded clothes, while a small drawer and a wide full-width drawer below keep socks, pyjamas and blankets neatly sorted. The soft scalloped trim, rounded wooden knobs and classic turned legs give it a sweet, timeless look that suits a nursery and still feels right as your child grows. Finished in a light wood tone, it brings a calm, airy feel to any kids' room.",
      ar: 'امنح ملابس طفلك بيتاً جميلاً مع دولاب الحواف المتموجة. بابان طويلان يفتحان على مساحة واسعة للملابس المعلقة والمطوية، بينما يحافظ درج صغير ودرج واسع بعرض الدولاب بالأسفل على ترتيب الجوارب والبيجامات والبطانيات. الحافة المتموجة الناعمة ومقابض الخشب الدائرية والأرجل المخروطة الكلاسيكية تمنحه مظهراً لطيفاً لا يبطل، يناسب غرفة الرضيع ويظل مناسباً كلما كبر طفلك. بتشطيب بلون الخشب الفاتح، يضيف إحساساً هادئاً ومنعشاً لأي غرفة أطفال.',
    },
    details: {
      en: ['Size: 100 cm wide × 55 cm deep × 160 cm tall', 'Two doors with space for hanging and folded clothes', 'One small drawer and one wide full-width drawer', 'Scalloped base trim and turned wooden legs (15 cm)', 'Rounded wooden knobs, easy for little hands', 'Wood: Aro blockboard', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 100 سم × عمق 55 سم × ارتفاع 160 سم', 'بابان بمساحة للملابس المعلقة والمطوية', 'درج صغير ودرج واسع بعرض الدولاب', 'قاعدة بحواف متموجة وأرجل خشبية مخروطة (15 سم)', 'مقابض خشبية دائرية سهلة للأيدي الصغيرة', 'الخشب: كونتر أرو', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'little-town-wardrobe', section: 'wardrobes', price: 11200,
    images: ['little-town-wardrobe.jpg', 'little-town-wardrobe-room.jpg', 'little-town-wardrobe-size.jpg'],
    colorImages: { dark: 'little-town-wardrobe-dark.jpg', black: 'little-town-wardrobe-black.jpg', white: 'little-town-wardrobe-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Little Town Wardrobe', ar: 'دولاب البيوت الصغيرة' },
    desc: {
      en: 'A storybook wardrobe shaped like a row of three little townhouses, with window cut-outs that show off clothes, baskets and treasures inside.',
      ar: 'دولاب كأنه من قصة أطفال على شكل صف من ثلاثة بيوت صغيرة، بنوافذ مفرغة تُظهر الملابس والسلال والكنوز الصغيرة بداخلها.',
    },
    long: {
      en: "Turn your child's room into a little town. The Little Town Wardrobe is shaped like three charming townhouses standing side by side, each with its own rooftop: a rounded gable, a pointed peak and a tall chimney. Arched and square window cut-outs let little ones peek inside and see their clothes, while doors open onto hanging rails and shelves for dresses, jackets, folded clothes and baskets. It's a showpiece that makes tidying up feel like playing house. Finished in a light wood tone, it brings warmth and a touch of fairy-tale magic to any kids' room.",
      ar: 'حوّل غرفة طفلك إلى بلدة صغيرة. دولاب البيوت الصغيرة على شكل ثلاثة بيوت ساحرة متجاورة، لكل منها سقفها الخاص: قمة مستديرة وأخرى مدببة ومدخنة طويلة. نوافذ مقوسة ومربعة مفرغة تتيح للصغار رؤية ملابسهم بالداخل، والأبواب تفتح على أعمدة تعليق ورفوف للفساتين والجواكت والملابس المطوية والسلال. قطعة مميزة تجعل الترتيب يبدو كلعبة البيت. بتشطيب بلون الخشب الفاتح، ويضيف دفئاً ولمسة من سحر الحكايات لأي غرفة أطفال.',
    },
    details: {
      en: ['Size: 120 cm wide × 30 cm deep × 130 cm tall', 'Three house-shaped sections with different rooftops', 'Arched and square window cut-outs', 'Hanging rails and shelves inside', 'Child-friendly height', 'Wood: Aro blockboard with MDF doors', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 120 سم × عمق 30 سم × ارتفاع 130 سم', 'ثلاثة أقسام على شكل بيوت بأسقف مختلفة', 'نوافذ مفرغة مقوسة ومربعة', 'أعمدة تعليق ورفوف بالداخل', 'ارتفاع مناسب للأطفال', 'الخشب: كونتر أرو وضلف MDF', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'sunny-changing-dresser', section: 'wardrobes', price: 7000,
    images: ['sunny-dresser-2.jpg', 'sunny-dresser-2-room.jpg', 'sunny-dresser-2-size.jpg'],
    colorImages: { dark: 'sunny-dresser-2-dark.jpg', black: 'sunny-dresser-2-black.jpg', white: 'sunny-dresser-2-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Sunny Changing Dresser', ar: 'ترابيزة التغيير المشمسة' },
    desc: {
      en: 'A baby changing table and chest of drawers in one, with a raised changing tray, a side tray for nappies and lots of drawers and shelves for baby things.',
      ar: 'ترابيزة تغيير للرضيع وشيفونيرة في قطعة واحدة، بصينية تغيير بحواف مرتفعة وصينية جانبية للحفاضات وأدراج ورفوف كثيرة لأغراض الطفل.',
    },
    long: {
      en: "Make nappy changes calm and easy with the Sunny Changing Dresser. On top, a raised-edge changing tray holds a changing mat securely, with a separate side tray to keep nappies, wipes and creams right at hand. Below, four roomy drawers, two open shelves and an extra small drawer give you space for clothes, blankets, books and baskets. Later, when the changing days are over, simply lift off the tray and it becomes a lovely chest of drawers that grows with your child. Finished in a warm wood tone with smooth cut-out finger grips instead of knobs, it brings a clean, cosy feel to any nursery.",
      ar: 'اجعل تغيير الحفاض هادئاً وسهلاً مع ترابيزة التغيير المشمسة. في الأعلى صينية تغيير بحواف مرتفعة تثبّت مرتبة التغيير بأمان، مع صينية جانبية منفصلة تبقي الحفاضات والمناديل والكريمات في متناول يدك. وفي الأسفل أربعة أدراج واسعة ورفان مفتوحان ودرج صغير إضافي تمنحك مساحة للملابس والبطانيات والكتب والسلال. ولاحقاً، عندما تنتهي أيام التغيير، ارفع الصينية لتصبح شيفونيرة جميلة تكبر مع طفلك. بتشطيب بلون الخشب الدافئ ومقابض مفرغة ناعمة بدلاً من المقابض البارزة، تضيف إحساساً بسيطاً ودافئاً لأي غرفة أطفال.',
    },
    details: {
      en: ['Size: 120 cm wide × 50 cm deep × 91.5 cm tall (84.5 cm body + 7 cm tray)', 'Raised-edge changing tray (74 cm) plus a side tray for nappies and wipes', 'Four large drawers and one small drawer', 'Two open shelves (40 × 47 cm) for baskets and books', 'Turns into a regular chest of drawers later', 'Cut-out finger grips, no knobs to bump into', 'Changing mat not included', 'Wood: Aro blockboard', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 120 سم × عمق 50 سم × ارتفاع 91.5 سم (84.5 سم الجسم + 7 سم الصينية)', 'صينية تغيير بحواف مرتفعة (74 سم) وصينية جانبية للحفاضات والمناديل', 'أربعة أدراج كبيرة ودرج صغير', 'رفان مفتوحان (40 × 47 سم) للسلال والكتب', 'تتحول لاحقاً إلى شيفونيرة عادية', 'مقابض مفرغة بدون مقابض بارزة', 'مرتبة التغيير غير مشمولة', 'الخشب: كونتر أرو', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'scallop-changing-dresser', section: 'wardrobes', price: 7000,
    images: ['scallop-changing-dresser.jpg', 'scallop-changing-dresser-room.jpg', 'scallop-changing-dresser-size.jpg'],
    colorImages: { dark: 'scallop-changing-dresser-dark.jpg', black: 'scallop-changing-dresser-black.jpg', white: 'scallop-changing-dresser-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Scallop Changing Dresser', ar: 'ترابيزة التغيير بالحواف المتموجة' },
    desc: {
      en: 'A pretty changing table and chest of drawers with a scalloped base and turned legs. It matches the Scallop Wardrobe for a complete nursery set.',
      ar: 'ترابيزة تغيير وشيفونيرة أنيقة بقاعدة بحواف متموجة وأرجل مخروطة، متناسقة مع دولاب الحواف المتموجة لطقم غرفة رضيع كامل.',
    },
    long: {
      en: "Bring a sweet, storybook feel to the nursery with the Scallop Changing Dresser. A raised-edge changing tray on top keeps the changing mat secure, with a side tray for nappies, wipes and creams. Five generous drawers, two open shelves and a small extra drawer hold tiny clothes, blankets, books and baskets. The soft scalloped trim, round wooden knobs and classic turned legs match our Scallop Wardrobe, so the two make a lovely nursery set. When the changing days are over, lift off the tray and it becomes a charming chest of drawers for years to come.",
      ar: 'أضف لمسة حالمة كأنها من قصة أطفال إلى غرفة الرضيع مع ترابيزة التغيير بالحواف المتموجة. صينية تغيير بحواف مرتفعة في الأعلى تثبّت مرتبة التغيير بأمان، مع صينية جانبية للحفاضات والمناديل والكريمات. خمسة أدراج واسعة ورفان مفتوحان ودرج صغير إضافي تحفظ الملابس الصغيرة والبطانيات والكتب والسلال. الحافة المتموجة الناعمة ومقابض الخشب الدائرية والأرجل المخروطة الكلاسيكية تتناسق مع دولاب الحواف المتموجة، ليكوّنا معاً طقماً جميلاً لغرفة الرضيع. وعندما تنتهي أيام التغيير، ارفع الصينية لتصبح شيفونيرة ساحرة لسنوات قادمة.',
    },
    details: {
      en: ['Size: 120 cm wide × 50 cm deep × 85 cm tall', 'Raised-edge changing tray plus a side tray for nappies and wipes', 'Five large drawers and one small drawer', 'Two open shelves for baskets and books', 'Scalloped base trim and turned wooden legs (15 cm)', 'Matches the Scallop Wardrobe', 'Changing mat not included', 'Wood: Aro blockboard', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 120 سم × عمق 50 سم × ارتفاع 85 سم', 'صينية تغيير بحواف مرتفعة وصينية جانبية للحفاضات والمناديل', 'خمسة أدراج كبيرة ودرج صغير', 'رفان مفتوحان للسلال والكتب', 'قاعدة بحواف متموجة وأرجل خشبية مخروطة (15 سم)', 'متناسقة مع دولاب الحواف المتموجة', 'مرتبة التغيير غير مشمولة', 'الخشب: كونتر أرو', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'little-chef-kitchen', section: 'kitchens', price: 6500,
    images: ['little-chef-kitchen.jpg', 'little-chef-kitchen-room.jpg', 'little-chef-kitchen-size.jpg'],
    colorImages: { dark: 'little-chef-kitchen-dark.jpg', white: 'little-chef-kitchen-white.jpg', pink: 'little-chef-kitchen-pink.jpg', blue: 'little-chef-kitchen-blue.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Little Chef Play Kitchen', ar: 'مطبخ الشيف الصغير' },
    desc: {
      en: 'A wooden play kitchen with a sink, four-ring hob, oven, washing machine and cupboard, plus a shelf and hooks for little utensils.',
      ar: 'مطبخ لعب خشبي فيه حوض وموقد بأربع عيون وفرن وغسالة ودولاب، بالإضافة إلى رف وعلاقات لأدوات المطبخ الصغيرة.',
    },
    long: {
      en: "Let your little chef cook up endless adventures. The Little Chef Play Kitchen has everything a young cook needs: a sink with a curved tap, a four-ring hob with turning knobs, an oven with a window door, a washing machine with a round porthole and a cupboard in the middle for pots and pans. Above, a backboard with a shelf and five hooks keeps play food, jars and utensils neatly on display. Built at the perfect height for small children and finished in warm natural wood, it sparks imagination, role play and sharing, and looks lovely in any playroom or kids' room.",
      ar: 'دع الشيف الصغير يطهو مغامرات لا تنتهي. مطبخ الشيف الصغير فيه كل ما يحتاجه الطاهي الصغير: حوض بصنبور منحني، وموقد بأربع عيون ومقابض تدور، وفرن بباب له نافذة، وغسالة بنافذة دائرية، ودولاب في المنتصف للحلل والأواني. وفي الأعلى لوح خلفي برف وخمس علاقات يعرض طعام اللعب والبرطمانات والأدوات بشكل مرتب. مصمم بالارتفاع المثالي للأطفال الصغار وبتشطيب الخشب الطبيعي الدافئ، ينمّي الخيال واللعب التمثيلي والمشاركة، ويبدو جميلاً في أي غرفة لعب أو غرفة أطفال.',
    },
    details: {
      en: ['Size: 80 cm wide × 40 cm deep × 90 cm tall', 'Counter height 55 cm, just right for little cooks', 'Sink with tap, four-ring hob and three turning knobs', 'Oven with window door, washing machine and middle cupboard', 'Backboard with a shelf and five hooks', 'Natural wood, dark wood, white, pink or blue finish', 'Utensils and play food not included', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 80 سم × عمق 40 سم × ارتفاع 90 سم', 'ارتفاع سطح العمل 55 سم، مناسب تماماً للطهاة الصغار', 'حوض بصنبور وموقد بأربع عيون وثلاثة مقابض تدور', 'فرن بباب له نافذة وغسالة ودولاب في المنتصف', 'لوح خلفي برف وخمس علاقات', 'تشطيب خشب طبيعي أو خشب غامق أو أبيض أو وردي أو أزرق', 'الأدوات وطعام اللعب غير مشمولين', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'little-chef-set', section: 'kitchens', price: 7500,
    images: ['little-chef-set.jpg', 'little-chef-set-room.jpg', 'little-chef-set-size.jpg'],
    colorImages: { dark: 'little-chef-set-dark.jpg', white: 'little-chef-set-white.jpg', pink: 'little-chef-set-pink.jpg', blue: 'little-chef-set-blue.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Little Chef Kitchen & Fridge Set', ar: 'طقم مطبخ وثلاجة الشيف الصغير' },
    desc: {
      en: 'Our Little Chef Play Kitchen with a matching two-door wooden fridge: a complete pretend kitchen for big cooking adventures.',
      ar: 'مطبخ الشيف الصغير مع ثلاجة خشبية متناسقة ببابين: مطبخ تخيلي كامل لمغامرات طبخ كبيرة.',
    },
    long: {
      en: "Everything your little chef needs for a full kitchen of their own. This set pairs the Little Chef Play Kitchen, with its sink, four-ring hob, oven, washing machine and cupboard, with a matching tall fridge that has two doors and shelves inside for play food, milk and treats. Side by side, they make a complete pretend kitchen where children can store groceries, wash, cook and serve, all while learning through role play. Built at child height in warm natural wood with sturdy angled legs, it's the heart of any playroom.",
      ar: 'كل ما يحتاجه الشيف الصغير لمطبخ كامل خاص به. يجمع هذا الطقم مطبخ الشيف الصغير بحوضه وموقده ذي العيون الأربع وفرنه وغسالته ودولابه، مع ثلاجة طويلة متناسقة ببابين ورفوف بالداخل لطعام اللعب والحليب والحلويات. جنباً إلى جنب، يكوّنان مطبخاً تخيلياً كاملاً يخزّن فيه الأطفال المشتريات ويغسلون ويطبخون ويقدّمون الطعام، وهم يتعلمون من خلال اللعب التمثيلي. مصنوع بارتفاع الطفل من الخشب الطبيعي الدافئ بأرجل مائلة متينة، ليكون قلب أي غرفة لعب.',
    },
    details: {
      en: ['Total size: 120 cm wide × 40 cm deep × 90 cm tall', 'Play kitchen: 80 cm wide, counter height 55 cm', 'Fridge: 40 cm wide with two doors and shelves inside', 'Sink with tap, four-ring hob, oven, washing machine and cupboard', 'Backboard with a shelf and five hooks', 'Natural wood, dark wood, white, pink or blue finish', 'Utensils and play food not included', 'Free delivery in Cairo'],
      ar: ['المقاس الكلي: عرض 120 سم × عمق 40 سم × ارتفاع 90 سم', 'المطبخ: عرض 80 سم، ارتفاع سطح العمل 55 سم', 'الثلاجة: عرض 40 سم ببابين ورفوف بالداخل', 'حوض بصنبور وموقد بأربع عيون وفرن وغسالة ودولاب', 'لوح خلفي برف وخمس علاقات', 'تشطيب خشب طبيعي أو خشب غامق أو أبيض أو وردي أو أزرق', 'الأدوات وطعام اللعب غير مشمولين', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'cottage-kitchen', section: 'kitchens', price: 5500,
    images: ['cottage-kitchen.jpg', 'cottage-kitchen-room.jpg', 'cottage-kitchen-size.jpg'],
    colorImages: { dark: 'cottage-kitchen-dark.jpg', white: 'cottage-kitchen-white.jpg', blue: 'cottage-kitchen-blue.jpg', pink: 'cottage-kitchen-pink.jpg' },
    colorNote: { en: 'The under-sink curtain colour is optional: choose any colour you like and tell us in your order.', ar: 'لون ستارة تحت الحوض اختياري: اختر اللون الذي تحبه واذكره في طلبك.' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Cottage Play Kitchen', ar: 'مطبخ الكوخ للأطفال' },
    desc: {
      en: 'A charming wooden play kitchen with a scalloped cottage roof, white sink, hob, oven and a pretty curtained cupboard.',
      ar: 'مطبخ لعب خشبي ساحر بسقف كوخ متموج وحوض أبيض وموقد وفرن ودولاب جميل بستارة.',
    },
    long: {
      en: "Bring the cosy charm of a country cottage to your playroom. The Cottage Play Kitchen is topped with a scalloped wooden roof and two open shelves for play food, cups and little pots. Below, a white farmhouse-style sink with a tap sits next to a four-ring hob with turning knobs and an oven with a window door and shelf. A soft orange curtain hides a cupboard under the sink for pans and toys. Built at just the right height for small chefs in warm natural wood, it invites hours of cooking, serving and imaginative play.",
      ar: 'أضف دفء وسحر الأكواخ الريفية إلى غرفة اللعب. مطبخ الكوخ للأطفال يعلوه سقف خشبي متموج ورفان مفتوحان لطعام اللعب والأكواب والحلل الصغيرة. وفي الأسفل حوض أبيض بطراز ريفي مع صنبور بجانب موقد بأربع عيون ومقابض تدور، وفرن بباب له نافذة ورف بالداخل. ستارة برتقالية ناعمة تخفي دولاباً تحت الحوض للحلل والألعاب. مصنوع بالارتفاع المناسب للطهاة الصغار من الخشب الطبيعي الدافئ، ليدعو إلى ساعات من الطبخ والتقديم واللعب التخيلي.',
    },
    details: {
      en: ['Size: 80 cm wide × 36 cm deep × 100 cm tall', 'Counter height 60 cm, just right for little cooks', 'White sink (30 × 20 × 12 cm) with a tap', 'Four-ring hob (28 × 20 cm) with four turning knobs', 'Oven with window door and shelf (inside 30 × 28 × 20 cm)', 'Curtained cupboard under the sink and two open shelves', 'Under-sink curtain colour is optional', 'Natural wood, white, pink or blue finish', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 80 سم × عمق 36 سم × ارتفاع 100 سم', 'ارتفاع سطح العمل 60 سم، مناسب تماماً للطهاة الصغار', 'حوض أبيض (30 × 20 × 12 سم) بصنبور', 'موقد بأربع عيون (28 × 20 سم) وأربعة مقابض تدور', 'فرن بباب له نافذة ورف (من الداخل 30 × 28 × 20 سم)', 'دولاب بستارة تحت الحوض ورفان مفتوحان', 'لون ستارة تحت الحوض اختياري', 'تشطيب خشب طبيعي أو أبيض أو وردي أو أزرق', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'scallop-crib', section: 'beds', price: 11900,
    images: ['scallop-crib.jpg', 'scallop-crib-room.jpg', 'scallop-crib-size.jpg'],
    colorImages: { dark: 'scallop-crib-dark.jpg', black: 'scallop-crib-black.jpg', white: 'scallop-crib-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Scallop Storage Crib', ar: 'سرير الرضيع بالحواف المتموجة' },
    desc: {
      en: 'A soft, rounded wooden crib with a big scalloped drawer underneath for blankets and baby clothes. It matches our Scallop Wardrobe and Changing Dresser.',
      ar: 'سرير رضيع خشبي ناعم بأركان دائرية ودرج كبير بحواف متموجة أسفله للبطانيات وملابس الطفل، متناسق مع دولاب وترابيزة التغيير بالحواف المتموجة.',
    },
    long: {
      en: "Give your baby a cosy, beautiful place to sleep with the Scallop Storage Crib. Thick rounded corner posts and smooth spindles on every side create a calm, safe space, and you can see your little one clearly from anywhere in the room. Underneath, a wide pull-out drawer with a scalloped front and two round knobs is divided into three sections, perfect for sheets, blankets and tiny clothes. Made in warm beech wood, it completes the Scallop collection alongside our Scallop Wardrobe and Scallop Changing Dresser for a nursery that matches beautifully.",
      ar: 'امنح طفلك مكاناً دافئاً وجميلاً للنوم مع سرير الرضيع بالحواف المتموجة. أعمدة أركان دائرية سميكة وقضبان ملساء من كل الجهات تصنع مساحة هادئة وآمنة، وتستطيع رؤية طفلك بوضوح من أي مكان في الغرفة. وفي الأسفل درج واسع منزلق بواجهة متموجة ومقبضين دائريين، مقسّم إلى ثلاثة أقسام، مثالي للملايات والبطانيات والملابس الصغيرة. مصنوع من الخشب الطبيعي الدافئ، ويكمل مجموعة الحواف المتموجة مع الدولاب وترابيزة التغيير لغرفة طفل متناسقة وجميلة.',
    },
    details: {
      en: ['Size: 140 cm long × 76 cm wide × 96 cm tall', 'Fits a 130 × 70 cm mattress, 10–12 cm thick (mattress not included)', 'Rail height 60 cm above the mattress base', 'Pull-out drawer (130 × 60 × 20 cm) with three sections', 'Scalloped drawer front with round wooden knobs', 'Matches the Scallop Wardrobe and Scallop Changing Dresser', 'Wood: Beech wood', 'Free delivery in Cairo'],
      ar: ['المقاس: طول 140 سم × عرض 76 سم × ارتفاع 96 سم', 'يناسب مرتبة 130 × 70 سم بسمك 10–12 سم (المرتبة غير مشمولة)', 'ارتفاع الجوانب 60 سم فوق قاعدة المرتبة', 'درج منزلق (130 × 60 × 20 سم) بثلاثة أقسام', 'واجهة درج متموجة بمقابض خشبية دائرية', 'متناسق مع دولاب وترابيزة التغيير بالحواف المتموجة', 'الخشب: خشب زان', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'wave-changing-dresser', section: 'wardrobes', price: 7000,
    images: ['wave-changing-dresser.jpg', 'wave-changing-dresser-room.jpg', 'wave-changing-dresser-size.jpg'],
    colorImages: { dark: 'wave-changing-dresser-dark.jpg', black: 'wave-changing-dresser-black.jpg', white: 'wave-changing-dresser-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Wave Changing Dresser', ar: 'ترابيزة التغيير المتموجة' },
    desc: {
      en: 'A changing table and chest of drawers with clean, handle-free drawer fronts, a soft wave-shaped base and turned legs.',
      ar: 'ترابيزة تغيير وشيفونيرة بواجهات أدراج بسيطة بدون مقابض، وقاعدة متموجة ناعمة وأرجل مخروطة.',
    },
    long: {
      en: "Simple, calm and made for busy days with a little one. The Wave Changing Dresser has a raised-edge changing tray on top to hold the changing mat securely, plus a side tray for nappies, wipes and creams. Five wide drawers with clean, handle-free fronts, two open shelves and a small extra drawer keep clothes, blankets and baskets close at hand. A gentle wave runs along the base above classic turned legs, giving it a soft, modern look. When the changing days are over, lift off the tray and it becomes a lovely chest of drawers that grows with your child.",
      ar: 'بسيطة وهادئة ومصممة للأيام المزدحمة مع طفلك الصغير. ترابيزة التغيير المتموجة فيها صينية تغيير بحواف مرتفعة في الأعلى تثبّت مرتبة التغيير بأمان، مع صينية جانبية للحفاضات والمناديل والكريمات. خمسة أدراج واسعة بواجهات بسيطة بدون مقابض ورفان مفتوحان ودرج صغير إضافي تبقي الملابس والبطانيات والسلال في متناول يدك. موجة ناعمة تمتد على القاعدة فوق أرجل مخروطة كلاسيكية، لتمنحها مظهراً عصرياً ناعماً. وعندما تنتهي أيام التغيير، ارفع الصينية لتصبح شيفونيرة جميلة تكبر مع طفلك.',
    },
    details: {
      en: ['Size: 120 cm wide × 50 cm deep × 85 cm tall', 'Raised-edge changing tray plus a side tray for nappies and wipes', 'Five large drawers and one small drawer, with handle-free fronts', 'Two open shelves for baskets and blankets', 'Wave-shaped base and turned wooden legs (15 cm)', 'Matches the Wave Wardrobe', 'Turns into a regular chest of drawers later', 'Changing mat not included', 'Wood: Aro blockboard', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 120 سم × عمق 50 سم × ارتفاع 85 سم', 'صينية تغيير بحواف مرتفعة وصينية جانبية للحفاضات والمناديل', 'خمسة أدراج كبيرة ودرج صغير بواجهات بدون مقابض', 'رفان مفتوحان للسلال والبطانيات', 'قاعدة متموجة وأرجل خشبية مخروطة (15 سم)', 'متناسقة مع الدولاب المتموج', 'تتحول لاحقاً إلى شيفونيرة عادية', 'مرتبة التغيير غير مشمولة', 'الخشب: كونتر أرو', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'wave-wardrobe', section: 'wardrobes', price: 16800,
    images: ['wave-wardrobe.jpg', 'wave-wardrobe-room.jpg', 'wave-wardrobe-size.jpg'],
    colorImages: { dark: 'wave-wardrobe-dark.jpg', black: 'wave-wardrobe-black.jpg', white: 'wave-wardrobe-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Wave Wardrobe', ar: 'الدولاب المتموج' },
    desc: {
      en: 'A calm two-door wardrobe with clean, handle-free fronts, two drawers, a soft wave-shaped base and turned legs. It matches the Wave Changing Dresser.',
      ar: 'دولاب هادئ ببابين وواجهات بسيطة بدون مقابض ودرجين وقاعدة متموجة ناعمة وأرجل مخروطة، متناسق مع ترابيزة التغيير المتموجة.',
    },
    long: {
      en: "Simple lines and a gentle wave make the Wave Wardrobe a soft, modern home for your child's clothes. Two tall doors open onto plenty of space for hanging and folded clothes, while a small drawer and a wide full-width drawer keep socks, pyjamas and blankets neatly sorted. The handle-free fronts keep the look clean and calm, and the wave-shaped base and classic turned legs add a playful touch. Finished in a light wood tone, it pairs perfectly with our Wave Changing Dresser for a nursery that matches beautifully.",
      ar: 'خطوط بسيطة وموجة ناعمة تجعل الدولاب المتموج بيتاً عصرياً وهادئاً لملابس طفلك. بابان طويلان يفتحان على مساحة واسعة للملابس المعلقة والمطوية، بينما يحافظ درج صغير ودرج واسع بعرض الدولاب على ترتيب الجوارب والبيجامات والبطانيات. الواجهات بدون مقابض تحافظ على مظهر بسيط وهادئ، والقاعدة المتموجة والأرجل المخروطة الكلاسيكية تضيف لمسة مرحة. بتشطيب بلون الخشب الفاتح، يتناسق تماماً مع ترابيزة التغيير المتموجة لغرفة طفل متناسقة وجميلة.',
    },
    details: {
      en: ['Size: 100 cm wide × 55 cm deep × 160 cm tall', 'Two doors with space for hanging and folded clothes', 'One small drawer and one wide full-width drawer', 'Handle-free fronts for a clean look', 'Wave-shaped base and turned wooden legs (15 cm)', 'Matches the Wave Changing Dresser', 'Wood: Aro blockboard', 'Free delivery in Cairo'],
      ar: ['المقاس: عرض 100 سم × عمق 55 سم × ارتفاع 160 سم', 'بابان بمساحة للملابس المعلقة والمطوية', 'درج صغير ودرج واسع بعرض الدولاب', 'واجهات بدون مقابض لمظهر بسيط', 'قاعدة متموجة وأرجل خشبية مخروطة (15 سم)', 'متناسق مع ترابيزة التغيير المتموجة', 'الخشب: كونتر أرو', 'توصيل مجاني داخل القاهرة'],
    },
  },
  {
    // price: 0 is a placeholder (shown as xxxx while prices are hidden). Set the real price before showing prices.
    id: 'climb-slide-set', section: 'climbing', price: 8400,
    images: ['climb-slide-set.jpg', 'climb-slide-set-room.jpg', 'climb-slide-set-size.jpg'],
    colorImages: { dark: 'climb-slide-set-dark.jpg', black: 'climb-slide-set-black.jpg', white: 'climb-slide-set-white.jpg' },
    badge: { en: 'New', ar: 'جديد' },
    name: { en: 'Climb & Slide 3-in-1 Set', ar: 'طقم التسلق والتزحلق ٣ في ١' },
    desc: {
      en: 'A wooden climbing triangle, climbing arch and two-sided ramp that link together into one big play course for climbing, crawling and sliding.',
      ar: 'مثلث تسلق خشبي وقوس تسلق ومنحدر بوجهين يتصلون معاً في مسار لعب كبير للتسلق والزحف والتزحلق.',
    },
    long: {
      en: "Turn any room into an indoor playground. This 3-in-1 set includes a climbing triangle, a climbing arch and a two-sided ramp with wooden climbing holds on one side and a smooth slide on the other. Hook the ramp onto the triangle or the arch, or link all three into one long course to climb up, crawl through and slide down. Flip the arch over and it becomes a gentle rocker. Every piece helps little ones build strength, balance and confidence while they play, and the pieces can be rearranged again and again to keep things new.",
      ar: 'حوّل أي غرفة إلى ملعب داخلي. يتضمن هذا الطقم ٣ في ١ مثلث تسلق وقوس تسلق ومنحدراً بوجهين، وجه بمقابض تسلق خشبية ووجه أملس للتزحلق. علّق المنحدر على المثلث أو على القوس، أو اربط الثلاثة معاً في مسار طويل للتسلق والزحف والتزحلق. اقلب القوس ليصبح هزازاً هادئاً. كل قطعة تساعد الصغار على بناء القوة والتوازن والثقة أثناء اللعب، ويمكن إعادة ترتيب القطع مرة بعد مرة ليبقى اللعب جديداً دائماً.',
    },
    details: {
      en: ['3 pieces: climbing triangle, climbing arch and two-sided ramp', 'Triangle: 87 × 73 cm, 76 cm tall', 'Arch: 96 × 52 cm, 50 cm tall (flips over into a rocker)', 'Ramp: 97.5 × 38.5 cm, with climbing holds on one side and a slide on the other', 'Link the pieces in different ways for new play courses', 'Wood: 12 mm multi-layer plywood', 'Free delivery in Cairo'],
      ar: ['٣ قطع: مثلث تسلق وقوس تسلق ومنحدر بوجهين', 'المثلث: 87 × 73 سم، ارتفاع 76 سم', 'القوس: 96 × 52 سم، ارتفاع 50 سم (ينقلب ليصبح هزازاً)', 'المنحدر: 97.5 × 38.5 سم، بمقابض تسلق من جهة ووجه للتزحلق من الجهة الأخرى', 'اربط القطع بطرق مختلفة لمسارات لعب جديدة', 'الخشب: أبلكاج طبقات 12 مم', 'توصيل مجاني داخل القاهرة'],
    },
  },
];

// Kids' rooms WORX has designed and built, shown in the "Rooms we've designed" gallery.
// Put the photos in assets/img/rooms/ and add one entry per room, for example:
//   { images: ['nursery-1.jpg', 'nursery-2.jpg'], title: { en: 'Nursery in New Cairo', ar: 'غرفة رضيع في التجمع' } },
// While the list is empty, the gallery says photos are coming soon.
const ROOMS = [
];

// Collections that mix products from different sections. They open like sections (#shop/<id>).
//   room: true puts the collection under "Shop by room" in the menu and in the "Shop by room" tiles
//   newest: n shows the n most recently added products (the last ones in PRODUCTS)
const COLLECTIONS = [
  { id: 'new', newest: 8, img: 'cottage-kitchen-room.jpg', name: { en: 'New Arrivals', ar: 'وصل حديثاً' } },
  { id: 'nursery', room: true, img: 'little-nest-cot-room.jpg', name: { en: 'Nursery', ar: 'غرفة المولود' },
    blurb: { en: 'Cots, cribs and changing dressers', ar: 'سراير رضع وترابيزات تغيير' },
    products: ['little-nest-cot', 'rainbow-arch-cot', 'wavy-cloud-cot', 'scallop-crib', 'sunny-changing-dresser', 'scallop-changing-dresser', 'wave-changing-dresser', 'montessori-wardrobe', 'house-of-books'] },
  { id: 'bedroom', room: true, img: 'safari-car-bed-room.jpg', name: { en: "Kids' Bedroom", ar: 'غرفة نوم الأطفال' },
    blurb: { en: 'Beds, wardrobes and bookshelves', ar: 'سراير ودواليب ومكتبات' },
    products: ['safari-car-bed', 'cozy-house-bed', 'dreamland-floor-bed', 'scallop-wardrobe', 'little-town-wardrobe', 'wave-wardrobe', 'montessori-wardrobe', 'textile-bookshelf', 'wave-shelf', 'fish-shelf'] },
  { id: 'playroom', room: true, img: 'little-chef-set-room.jpg', name: { en: 'Playroom', ar: 'غرفة اللعب' },
    blurb: { en: 'Play kitchens, climbing and toy storage', ar: 'مطابخ لعب وتسلق وتخزين ألعاب' },
    products: ['little-chef-kitchen', 'little-chef-set', 'cottage-kitchen', 'climb-slide-set', 'zoo-toy-keeper', 'textile-bookshelf', 'house-of-books'] },
];
