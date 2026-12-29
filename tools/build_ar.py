#!/usr/bin/env python3
"""Build ar.html (Arabic, right-to-left) from index.html.

Each pair below is (English text in index.html, Arabic replacement). Every
occurrence is replaced, so a label used in several places (a category name in
the menu, filters and product cards) needs only one pair.
The script stops with an error if any English text is missing, so a change
to index.html can't silently leave part of the Arabic page untranslated.

    python3 tools/build_ar.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

PAIRS = [
    # <head>
    ('<html lang="en">', '<html lang="ar" dir="rtl">'),
    ("<title>WORX Kids | Wooden Toys, Kids' Furniture &amp; Play Areas — New Cairo</title>",
     '<title>WORX Kids | ألعاب خشبية وأثاث وأماكن لعب للأطفال — القاهرة الجديدة</title>'),
    ('''content="WORX Kids — wooden climbing sets, play kitchens, dollhouses, kids' furniture and custom play areas in New Cairo. Order on WhatsApp."''',
     'content="WORX Kids — ألعاب تسلق خشبية، مطابخ لعب، بيوت دمى، أثاث أطفال وأماكن لعب حسب الطلب في القاهرة الجديدة. اطلب عبر واتساب."'),
    ('''content="WORX Kids | Wooden Toys, Kids' Furniture & Play Areas"''', 'content="WORX Kids | ألعاب خشبية وأثاث وأماكن لعب للأطفال"'),
    ('''content="Climbing sets, play kitchens, dollhouses, kids' furniture and custom play areas by WORX."''',
     'content="ألعاب تسلق، مطابخ لعب، بيوت دمى، أثاث أطفال وأماكن لعب حسب الطلب من WORX."'),

    # Top bar & header
    ('<span>Call us</span>', '<span>اتصل بنا</span>'),
    ('<span>WhatsApp</span>', '<span>واتساب</span>'),
    ('<span>Find us</span>', '<span>موقعنا</span>'),
    ('<a href="ar.html" class="topbar__lang" lang="ar" hreflang="ar">عربي</a>', '<a href="index.html" class="topbar__lang" lang="en" hreflang="en">English</a>'),
    ('aria-label="WORX Kids — home"', 'aria-label="WORX Kids — الرئيسية"'),
    ('aria-label="Search in"><option value="">All categories</option>', 'aria-label="البحث في"><option value="">كل الأقسام</option>'),
    ('placeholder="What are you looking for?" aria-label="Search products"', 'placeholder="بتدور على إيه؟" aria-label="ابحث في المنتجات"'),
    ('aria-label="Search">', 'aria-label="بحث">'),
    ('aria-label="Contact us"', 'aria-label="تواصل معنا"'),
    ('aria-label="Open menu"', 'aria-label="فتح القائمة"'),
    ('aria-label="Shop"', 'aria-label="المتجر"'),
    ('data-nav="new">New arrivals</a>', 'data-nav="new">وصل حديثاً</a>'),
    ('class="cats__hot">Free delivery in Cairo</a>', 'class="cats__hot">توصيل مجاني داخل القاهرة</a>'),
    ('aria-controls="dropRooms">Shop by room', 'aria-controls="dropRooms">تسوق حسب الغرفة'),
    ('aria-controls="dropProducts">Shop by product', 'aria-controls="dropProducts">تسوق حسب المنتج'),
    ('data-nav="beds">Beds</a>', 'data-nav="beds">سراير</a>'),
    ('data-nav="kitchens">Play kitchens</a>', 'data-nav="kitchens">مطابخ لعب</a>'),
    ('data-nav="wardrobes">Wardrobes</a>', 'data-nav="wardrobes">دواليب</a>'),
    ('<li><a href="#rooms">Design a room</a></li>', '<li><a href="#rooms">صمّم غرفة</a></li>'),

    # Category icons, moving strip
    ('aria-label="Categories"', 'aria-label="الأقسام"'),
    ('aria-label="Free delivery in Cairo · Any colour you like · Handmade in the WORX workshop"', 'aria-label="توصيل مجاني داخل القاهرة · أي لون تحبه · صناعة يدوية في ورشة WORX"'),
    ('<span>Free delivery in Cairo</span>', '<span>توصيل مجاني داخل القاهرة</span>'),
    ('<span>Light wood, dark wood, white or any colour you like</span>', '<span>خشب فاتح أو غامق أو أبيض أو أي لون تحبه</span>'),
    ('<span>Handmade in the WORX workshop</span>', '<span>صناعة يدوية في ورشة WORX</span>'),
    ('<span>Visit our showroom at Park Mall</span>', '<span>زورونا في معرضنا ببارك مول</span>'),
    ('<span>Pay easily with InstaPay</span>', '<span>ادفع بسهولة بإنستاباي</span>'),

    # Hero slider
    ('aria-roledescription="carousel" aria-label="Featured"', 'aria-roledescription="carousel" aria-label="مختارات"'),
    ('aria-roledescription="slide"', 'aria-roledescription="شريحة"'),
    ("<p class=\"slide__kicker\">Kids' beds</p>", '<p class="slide__kicker">سراير أطفال</p>'),
    ("<h2>Beds they'll <em>dream</em> in</h2>", '<h2>سراير <em>يحلمون</em> فيها</h2>'),
    ('<h1 class="sr-only">WORX Kids — Wooden furniture designed for little dreamers.</h1>', '<h1 class="sr-only">WORX Kids — أثاث خشبي مصمم للحالمين الصغار.</h1>'),
    ('alt="Happy New Year from WORX Kids: a wooden crib with a scalloped storage drawer beside a holiday tree"', 'alt="سنة سعيدة من WORX Kids: سرير رضيع خشبي بدرج تخزين بحواف متموجة جنب شجرة العيد"'),
    ('alt="Happy New Year from WORX Kids: a wooden play kitchen with a striped awning, sink and oven"', 'alt="سنة سعيدة من WORX Kids: مطبخ لعب خشبي بمظلة مقلمة وحوض وفرن"'),
    ('alt="Happy New Year from WORX Kids: a wooden house-shaped caddy filled with books, pencils and toys"', 'alt="سنة سعيدة من WORX Kids: صندوق خشبي على شكل بيت مليان كتب وأقلام وألعاب"'),
    ('alt="A WORX Kids nursery with a wooden crib, shelf and table, decorated for the holidays"', 'alt="غرفة أطفال من WORX Kids فيها سرير رضيع خشبي ورف وترابيزة، مزينة للأعياد"'),
    ('<span class="btn btn--coral">Shop now</span>', '<span class="btn btn--coral">تسوق الآن</span>'),
    ('<p>Car beds, house beds, floor beds and cots, handmade in wood and ready in the colour you choose.</p>', '<p>سراير عربية وسراير بيت وسراير أرضية وسراير رضع، مصنوعة يدوياً من الخشب وباللون اللي تختاره.</p>'),
    ('>Shop beds</a>', '>تسوق السراير</a>'),
    ('class="btn btn--outline">Design a room</a>', 'class="btn btn--outline">صمّم غرفة</a>'),
    ('alt="A boy reading on the Safari Car Bed"', 'alt="طفل يقرأ على سرير سيارة السفاري"'),
    ('<p class="slide__kicker">Play kitchens</p>', '<p class="slide__kicker">مطابخ لعب</p>'),
    ('<h2>Little chefs, <em>big</em> fun</h2>', '<h2>شيفات صغار، <em>ومتعة</em> كبيرة</h2>'),
    ('<p>Wooden play kitchens with a sink, hob, oven and fridge. Now in pink and blue too.</p>', '<p>مطابخ لعب خشبية فيها حوض وموقد وفرن وثلاجة. ودلوقتي متاحة بالوردي والأزرق كمان.</p>'),
    ('>Shop play kitchens</a>', '>تسوق مطابخ اللعب</a>'),
    ('alt="A child cooking at the Little Chef Kitchen and Fridge Set"', 'alt="طفل يطبخ في طقم مطبخ وثلاجة الشيف الصغير"'),
    ('<p class="slide__kicker">Climbing sets</p>', '<p class="slide__kicker">ألعاب التسلق</p>'),
    ('<h2>Climb, slide <em>&amp;</em> rock</h2>', '<h2>تسلّق، اتزحلق <em>و</em>اتهز</h2>'),
    ('<p>A climbing triangle, ramp and rocking arch that keep active kids busy all day.</p>', '<p>مثلث تسلق وزحليقة وقوس هزاز يخلّوا الأطفال النشيطين مشغولين طول اليوم.</p>'),
    ('>Shop climbing sets</a>', '>تسوق ألعاب التسلق</a>'),
    ('alt="The Climb and Slide 3-in-1 Set in a playroom"', 'alt="طقم التسلق والتزحلق ٣ في ١ في غرفة لعب"'),
    ('<p class="slide__kicker">Nursery</p>', '<p class="slide__kicker">غرفة المولود</p>'),
    ('<h2>A <em>cosy</em> start for your baby</h2>', '<h2>بداية <em>دافية</em> لطفلك</h2>'),
    ('<p>Cots, cribs and changing dressers made to match, so the whole nursery fits together.</p>', '<p>سراير رضع وترابيزات تغيير متناسقة مع بعض، عشان غرفة المولود كلها تبقى طقم واحد.</p>'),
    ('>Shop the nursery</a>', '>تسوق غرفة المولود</a>'),
    ('alt="A mother beside the Little Nest Cot"', 'alt="أم بجانب سرير العش الصغير"'),
    ('aria-label="Previous slide"', 'aria-label="الشريحة السابقة"'),
    ('aria-label="Next slide"', 'aria-label="الشريحة التالية"'),

    # New arrivals, shop by room
    ('<h2>New arrivals</h2>', '<h2>وصل حديثاً</h2>'),
    ('class="row-head__all">View all</a>', 'class="row-head__all">عرض الكل</a>'),
    ('<h2>Shop by room</h2>', '<h2>تسوق حسب الغرفة</h2>'),
    ('No products match your search. Try another word, or ask us on WhatsApp and we\'ll help you find it.', 'مفيش منتجات مطابقة للبحث. جرّب كلمة تانية، أو اسألنا على واتساب ونساعدك تلاقي اللي محتاجه.'),

    # Category names (menu, tiles, filters, product cards)
    ('>Contact<', '>تواصل معنا<'),

    # Hero


    # Kids' rooms
    ("<p class=\"eyebrow\">Kids' rooms &amp; furniture</p>", '<p class="eyebrow">غرف وأثاث الأطفال</p>'),
    ("<h2>Rooms we've designed for kids</h2>", '<h2>غرف صممناها للأطفال</h2>'),
    ("Every room is designed and built by the WORX team to fit the child and the space. See some of our work, then book a meeting at our showroom to design yours.",
     'كل غرفة يصممها وينفذها فريق WORX لتناسب الطفل والمساحة. شاهد بعض أعمالنا، ثم احجز موعداً في معرضنا لتصميم غرفتك.'),
    ("Photos of our kids' rooms are coming soon. Visit our showroom at Park Mall to see our work and materials in person.",
     'صور غرف الأطفال التي نفذناها قريباً. زر معرضنا في بارك مول لترى أعمالنا والخامات بنفسك.'),
    ("<h3>Design your child's room with us</h3>", '<h3>صمّم غرفة طفلك معنا</h3>'),
    ("Meet our designers at our showroom in Park Mall. Bring your room measurements or a few photos, and we'll plan the room together: layout, colours, materials and price.",
     'قابل مصممينا في معرضنا ببارك مول. أحضر مقاسات الغرفة أو بعض الصور، وسنخطط الغرفة معاً: التوزيع والألوان والخامات والسعر.'),
    ('<li>Beds, bunk beds and loft beds</li>', '<li>سراير، سراير دورين وسراير علوية</li>'),
    ('<li>Wardrobes with low rails and adjustable shelves</li>', '<li>دواليب بشماعات منخفضة ورفوف قابلة للتعديل</li>'),
    ('<li>Study desks, toy storage and reading corners</li>', '<li>مكاتب مذاكرة، تخزين ألعاب وأركان قراءة</li>'),
    ('<strong>Showroom:</strong> G 32 AB Park Mall, 90th St, New Cairo<br><strong>Open:</strong> Sunday – Thursday 10:30am – 10pm<br>Friday &amp; Saturday 2pm – 10pm',
     '<strong>المعرض:</strong> G 32 AB بارك مول، شارع التسعين، القاهرة الجديدة<br><strong>المواعيد:</strong> الأحد – الخميس ١٠:٣٠ صباحاً – ١٠ مساءً<br>الجمعة والسبت ٢ ظهراً – ١٠ مساءً'),
    ('<h3>Book a design meeting</h3>', '<h3>احجز موعد تصميم</h3>'),
    ('<label>Preferred day<input', '<label>اليوم المفضل<input'),
    ('<label>Preferred time', '<label>الوقت المفضل'),
    ('<option>10:30am – 2pm</option>', '<option>١٠:٣٠ صباحاً – ٢ ظهراً</option>'),
    ('<option>2pm – 6pm</option>', '<option>٢ ظهراً – ٦ مساءً</option>'),
    ('<option>6pm – 10pm</option>', '<option>٦ – ١٠ مساءً</option>'),
    ('<label>The room is for', '<label>الغرفة لـ'),
    ('<option>A baby (nursery)</option>', '<option>رضيع (غرفة مولود)</option>'),
    ('<option>One child</option>', '<option>طفل واحد</option>'),
    ('<option>Siblings sharing a room</option>', '<option>إخوة في غرفة واحدة</option>'),
    ('<option>A teenager</option>', '<option>مراهق</option>'),
    ('<label>Notes (optional)<textarea name="notes" rows="3" placeholder="Room size, children\'s ages, ideas...">',
     '<label>ملاحظات (اختياري)<textarea name="notes" rows="3" placeholder="مساحة الغرفة، أعمار الأطفال، أفكارك...">'),
    ('>Book via WhatsApp</button>', '>احجز عبر واتساب</button>'),
    ("We'll confirm your meeting time on WhatsApp.", 'سنؤكد موعدك على واتساب.'),
    ("<h3>Ready-made kids' furniture</h3>", '<h3>أثاث أطفال جاهز</h3>'),
    ('Prefer something ready to order? Browse our beds, wardrobes and shelves.', 'تفضّل قطعاً جاهزة للطلب؟ تصفح السراير والدواليب والرفوف.'),
    ('aria-label="Close photos"', 'aria-label="إغلاق الصور"'),

    # Shop
    ('<p class="eyebrow">Shop</p>', '<p class="eyebrow">المتجر</p>'),
    ('<h2>Shop by section</h2>', '<h2>تسوق حسب القسم</h2>'),
    ('Pick a section to see its products. Add to cart, pay with InstaPay, and your order comes straight to us on WhatsApp.',
     'اختر قسماً لترى منتجاته. أضف إلى السلة، وادفع عبر إنستاباي، ويصلنا طلبك مباشرة على واتساب.'),
    ('>‹ All sections<', '>› كل الأقسام<'),
    ("New products are coming to this section soon. Tell us what you're looking for and we'll help you find it.",
     'منتجات جديدة قادمة إلى هذا القسم قريباً. أخبرنا بما تبحث عنه وسنساعدك في إيجاده.'),
    ('id="secAsk" target="_blank" rel="noopener">Ask on WhatsApp<', 'id="secAsk" target="_blank" rel="noopener">اسأل عبر واتساب<'),

    # Custom
    ('<p class="eyebrow">Made to measure</p>', '<p class="eyebrow">حسب المقاس</p>'),
    ('<h2>Custom play areas</h2>', '<h2>أماكن لعب حسب الطلب</h2>'),
    ('The WORX team that builds custom kitchens and dressing rooms also designs and builds play areas, made to fit your space.',
     'فريق WORX الذي يصنع المطابخ وغرف الملابس حسب الطلب يصمم وينفذ أيضاً أماكن اللعب، مصنوعة لتناسب مساحتك.'),
    ('<h3>Play areas</h3>', '<h3>أماكن اللعب</h3>'),
    ('From a playroom at home to a full indoor play zone for your business.', 'من غرفة لعب في البيت إلى منطقة لعب داخلية كاملة لمشروعك.'),
    ('<li>Climbing walls, rope nets and play towers with slides</li>', '<li>حوائط تسلق، شبكات حبال وأبراج لعب بزحاليق</li>'),
    ('<li>Soft play zones and ball pits for little ones</li>', '<li>مناطق سوفت بلاي وحمامات كرات للصغار</li>'),
    ('<li>Sensory and activity walls</li>', '<li>حوائط حسية وأنشطة</li>'),
    ('>Plan a play area</a>', '>خطط مكان لعب</a>'),
    ('aria-label="Where we build play areas"', 'aria-label="أين ننفذ أماكن اللعب"'),
    ('<li>Homes &amp; villas</li>', '<li>بيوت وفيلات</li>'),
    ('<li>Nurseries &amp; schools</li>', '<li>حضانات ومدارس</li>'),
    ('<li>Clubs &amp; compounds</li>', '<li>نوادي وكمبوندات</li>'),
    ('<li>Restaurants &amp; cafés</li>', '<li>مطاعم وكافيهات</li>'),
    ('<li>Clinics &amp; waiting rooms</li>', '<li>عيادات وصالات انتظار</li>'),
    ('<li>Malls &amp; showrooms</li>', '<li>مولات ومعارض</li>'),

    # Safety
    ('<p class="eyebrow">Safety first</p>', '<p class="eyebrow">الأمان أولاً</p>'),
    ('<h2>Built for climbing, jumping and everything in between</h2>', '<h2>مصنوع للتسلق والقفز وكل ما بينهما</h2>'),
    ("Kids don't just use furniture, they test it. So we design every piece with safety in mind from the first sketch.",
     'الأطفال لا يستخدمون الأثاث فقط، بل يختبرونه. لذلك نصمم كل قطعة مع مراعاة الأمان من أول رسمة.'),
    ('<strong>Rounded edges &amp; corners</strong><span>No sharp corners at head height. Everything is sanded smooth.</span>',
     '<strong>حواف وزوايا دائرية</strong><span>لا زوايا حادة في مستوى الرأس، وكل الأسطح ناعمة.</span>'),
    ('<strong>Child-safe finishes</strong><span>Low-odour, child-friendly paints and finishes.</span>',
     '<strong>تشطيبات آمنة للأطفال</strong><span>دهانات وتشطيبات مناسبة للأطفال وقليلة الرائحة.</span>'),
    ("<strong>Fixed to the wall</strong><span>Wardrobes, shelves and towers are anchored so they can't tip over.</span>",
     '<strong>تثبيت في الحائط</strong><span>الدواليب والرفوف والأبراج مثبتة حتى لا تنقلب.</span>'),
    ('<strong>Soft landings</strong><span>Padded flooring and cushioned zones under climbing and play areas.</span>',
     '<strong>هبوط ناعم</strong><span>أرضيات مبطنة ومناطق إسفنجية تحت أماكن التسلق واللعب.</span>'),

    # Process
    ('<p class="eyebrow">How it works</p>', '<p class="eyebrow">خطوات العمل</p>'),
    ('<h2>Custom projects in four steps</h2>', '<h2>المشاريع حسب الطلب في أربع خطوات</h2>'),
    ('<h3>Chat &amp; measure</h3><p>Tell us about your space and your kids. We visit to take measurements.</p>',
     '<h3>تواصل وقياس</h3><p>أخبرنا عن مساحتك وأطفالك، ونزورك لأخذ المقاسات.</p>'),
    ('<h3>Design</h3><p>We design the room or play area and agree on colours, materials and price.</p>',
     '<h3>التصميم</h3><p>نصمم الغرفة أو مكان اللعب ونتفق على الألوان والخامات والسعر.</p>'),
    ('<h3>Build</h3><p>Our craftsmen build every piece in the WORX workshop.</p>',
     '<h3>التصنيع</h3><p>حرفيونا يصنعون كل قطعة في ورشة WORX.</p>'),
    ("<h3>Install &amp; play</h3><p>We deliver, install and secure everything. Then it's time to play!</p>",
     '<h3>التركيب واللعب</h3><p>نوصّل ونركّب ونثبّت كل شيء. ثم يبدأ وقت اللعب!</p>'),

    # FAQ
    ('<p class="eyebrow">FAQ</p>', '<p class="eyebrow">الأسئلة الشائعة</p>'),
    ('<h2>Questions parents ask</h2>', '<h2>أسئلة يطرحها الآباء</h2>'),
    ('<summary>How do I order a product?</summary><p>Add products to your cart and tap Checkout. Enter your delivery details, pay the total with InstaPay, then tap "Send order". Your order opens in WhatsApp, where you attach the payment screenshot and send it to us.</p>',
     '<summary>كيف أطلب منتجاً؟</summary><p>أضف المنتجات إلى السلة واضغط "إتمام الطلب". أدخل بيانات التوصيل، وادفع الإجمالي عبر إنستاباي، ثم اضغط "أرسل الطلب". سيفتح طلبك في واتساب، أرفق صورة التحويل وأرسله لنا.</p>'),
    ("<summary>How much is delivery?</summary><p>Delivery is free anywhere in Cairo. Outside Cairo, the fee depends on the product: small items go by courier, while large pieces need a van and our team to install them. Send your order and we'll confirm the fee on WhatsApp before you pay.</p>",
     '<summary>كم تكلفة التوصيل؟</summary><p>التوصيل مجاني في أي مكان داخل القاهرة. خارج القاهرة تختلف الرسوم حسب المنتج: المنتجات الصغيرة تُرسل مع مندوب، أما القطع الكبيرة فتحتاج سيارة وفريقنا لتركيبها. أرسل طلبك وسنؤكد الرسوم معك على واتساب قبل الدفع.</p>'),
    ('<summary>How do I pay?</summary><p>We accept InstaPay transfers to our bank account. The total and the account details are shown at checkout. We confirm your order as soon as we receive the payment.</p>',
     '<summary>كيف أدفع؟</summary><p>نقبل التحويل عبر إنستاباي إلى حسابنا البنكي. يظهر الإجمالي وبيانات الحساب عند إتمام الطلب، ونؤكد طلبك فور استلام التحويل.</p>'),
    ("<summary>Can I see the products before buying?</summary><p>Yes. You're welcome to visit our showroom in Park Mall, New Cairo. Message us first to check what's on display.</p>",
     '<summary>هل يمكنني رؤية المنتجات قبل الشراء؟</summary><p>نعم. يسعدنا زيارتك لمعرضنا في بارك مول، القاهرة الجديدة. راسلنا أولاً لنخبرك بالمعروض.</p>'),
    ("<summary>Can you make a product in a different size or colour?</summary><p>Often, yes. Tell us what you need and we'll let you know what's possible.</p>",
     '<summary>هل يمكن تنفيذ منتج بمقاس أو لون مختلف؟</summary><p>غالباً نعم. أخبرنا بما تحتاجه وسنخبرك بالممكن.</p>'),
    ("<summary>Do you build play areas for businesses?</summary><p>Yes. We design and build play areas for nurseries, schools, clubs, restaurants, clinics and more. Send us your space and we'll suggest a plan.</p>",
     '<summary>هل تنفذون أماكن لعب للأماكن التجارية؟</summary><p>نعم. نصمم وننفذ أماكن لعب للحضانات والمدارس والنوادي والمطاعم والعيادات وغيرها. أرسل لنا تفاصيل المساحة وسنقترح عليك خطة.</p>'),
    ("<summary>How long does a custom project take?</summary><p>It depends on the size of the project. We'll give you a clear timeline together with your quote.</p>",
     '<summary>كم يستغرق المشروع حسب الطلب؟</summary><p>يعتمد على حجم المشروع. سنعطيك جدولاً زمنياً واضحاً مع عرض السعر.</p>'),

    # Contact
    ('<p class="eyebrow">Contact</p>', '<p class="eyebrow">تواصل معنا</p>'),
    ("<h2>Let's build something fun</h2>", '<h2>لنصنع شيئاً ممتعاً معاً</h2>'),
    ("Ask about a product, or tell us about your child's room or play area idea, and we'll get back to you with a free quote. You're also welcome to visit our showroom.",
     'اسأل عن منتج، أو أخبرنا عن غرفة طفلك أو فكرة مكان اللعب، وسنرد عليك بعرض سعر مجاني. ويسعدنا أيضاً زيارتك لمعرضنا.'),
    ('<dt>Showroom</dt><dd>G 32 AB Park Mall, 90th St, New Cairo</dd>',
     '<dt>المعرض</dt><dd>G 32 AB بارك مول، شارع التسعين، القاهرة الجديدة</dd>'),
    ('<dt>Phone</dt>', '<dt>الهاتف</dt>'),
    ('<dt>Hours</dt><dd>Sunday – Thursday: 10:30am – 10pm<br>Friday &amp; Saturday: 2pm – 10pm</dd>', '<dt>المواعيد</dt><dd>الأحد – الخميس: ١٠:٣٠ صباحاً – ١٠ مساءً<br>الجمعة والسبت: ٢ ظهراً – ١٠ مساءً</dd>'),
    ('aria-label="WORX on Facebook"', 'aria-label="WORX على فيسبوك"'),
    ('aria-label="WORX on Instagram"', 'aria-label="WORX على إنستجرام"'),
    ('<h3>Send us a message</h3>', '<h3>أرسل لنا رسالة</h3>'),
    ('<label>Name<input', '<label>الاسم<input'),
    ('<label>Phone<input', '<label>الهاتف<input'),
    ('<label>What would you like?', '<label>ماذا تحتاج؟'),
    ('<option>A product from the shop</option>', '<option>منتج من المتجر</option>'),
    ("<option>A kids' room design</option>", '<option>تصميم غرفة أطفال</option>'),
    ('<option>Home playroom</option>', '<option>غرفة لعب منزلية</option>'),
    ('<option>Play area for a business</option>', '<option>مكان لعب لمشروع تجاري</option>'),
    ('<option>Something else</option>', '<option>شيء آخر</option>'),
    ("<label>Child's age (optional)<input name=\"age\" placeholder=\"e.g. 4 and 7\">",
     '<label>عمر الطفل (اختياري)<input name="age" placeholder="مثلاً ٤ و٧ سنوات">'),
    ("<label>Message<textarea name=\"message\" rows=\"4\" placeholder=\"Tell us what you're looking for\">",
     '<label>الرسالة<textarea name="message" rows="4" placeholder="أخبرنا بما تبحث عنه">'),
    ('>Send via WhatsApp</button>', '>أرسل عبر واتساب</button>'),
    ('Opens WhatsApp with your message ready to send to +20 111 777 6327.',
     'يفتح واتساب ورسالتك جاهزة للإرسال إلى <span dir="ltr">+20 111 777 6327</span>.'),
    ('title="WORX showroom location — Park Mall, New Cairo"', 'title="موقع معرض WORX — بارك مول، القاهرة الجديدة"'),
    ('>Get directions</a>', '>الاتجاهات</a>'),

    # Cart & checkout
    ('aria-label="Open cart"', 'aria-label="فتح السلة"'),
    ('<h2 id="cartTitle">Your cart</h2>', '<h2 id="cartTitle">سلة التسوق</h2>'),
    ('aria-label="Close cart"', 'aria-label="إغلاق السلة"'),
    ('aria-label="Close product details"', 'aria-label="إغلاق تفاصيل المنتج"'),
    ('>Your cart is empty.<', '>سلة التسوق فارغة.<'),
    ('>‹ Back to cart<', '>› العودة إلى السلة<'),
    ('<h3>Delivery details</h3>', '<h3>بيانات التوصيل</h3>'),
    ('<label>Delivery to', '<label>التوصيل إلى'),
    ('<option value="cairo">Cairo (free delivery)</option>', '<option value="cairo">القاهرة (توصيل مجاني)</option>'),
    ('<option value="outside">Outside Cairo</option>', '<option value="outside">خارج القاهرة</option>'),
    ('<label>Area<input name="area" autocomplete="address-level2" placeholder="e.g. New Cairo, Maadi"',
     '<label>المنطقة<input name="area" autocomplete="address-level2" placeholder="مثلاً التجمع، المعادي"'),
    ('<label>Address<textarea', '<label>العنوان<textarea'),
    ('<label>Notes (optional)<input', '<label>ملاحظات (اختياري)<input'),
    ('<label for="promoInput">Promo code (optional)</label>', '<label for="promoInput">كود الخصم (اختياري)</label>'),
    ('id="promoApply">Apply</button>', 'id="promoApply">تطبيق</button>'),
    ('<dt>Discount</dt>', '<dt>الخصم</dt>'),
    ('<h3>Pay with InstaPay</h3>', '<h3>الدفع عبر إنستاباي</h3>'),
    ('<strong>1.</strong> Tap "Send order". We\'ll reply on WhatsApp with the delivery fee for your area.',
     '<strong>١.</strong> اضغط "أرسل الطلب"، وسنرد عليك على واتساب برسوم التوصيل لمنطقتك.'),
    ('<strong>2.</strong> Then transfer the total with InstaPay to this bank account:',
     '<strong>٢.</strong> ثم حوّل الإجمالي عبر إنستاباي إلى هذا الحساب البنكي:'),
    ('<strong>3.</strong> Send us the payment screenshot on WhatsApp.', '<strong>٣.</strong> أرسل لنا صورة التحويل على واتساب.'),
    ('<strong>1.</strong> Open InstaPay and transfer <strong class="js-total"></strong> to this bank account:',
     '<strong>١.</strong> افتح إنستاباي وحوّل <strong class="js-total"></strong> إلى هذا الحساب البنكي:'),
    ('<dt>Bank</dt>', '<dt>البنك</dt>'),
    ('<dt>Account name</dt>', '<dt>اسم الحساب</dt>'),
    ('<dt>Account number</dt>', '<dt>رقم الحساب</dt>'),
    ('id="copyNumber">Copy</button>', 'id="copyNumber">نسخ</button>'),
    ("We'll send you our bank account details on WhatsApp.", 'سنرسل لك بيانات الحساب البنكي على واتساب.'),
    ('>Open InstaPay payment link<', '>افتح رابط الدفع في إنستاباي<'),
    ('<strong>2.</strong> Tap "Send order" and attach your payment screenshot in WhatsApp.',
     '<strong>٢.</strong> اضغط "أرسل الطلب" وأرفق صورة التحويل في واتساب.'),
    ('>Send order on WhatsApp</button>', '>أرسل الطلب عبر واتساب</button>'),
    ('<h3>Thank you!</h3>', '<h3>شكراً لك!</h3>'),
    ("Your order <strong class=\"js-order-id\"></strong> is ready in WhatsApp. Send the message with your InstaPay screenshot and we'll confirm your order and delivery.",
     'طلبك <strong class="js-order-id"></strong> جاهز في واتساب. أرسل الرسالة مع صورة تحويل إنستاباي وسنؤكد طلبك وموعد التوصيل.'),
    ("Your order <strong class=\"js-order-id\"></strong> is ready in WhatsApp. Send it, and we'll reply with the delivery fee and the total to transfer.",
     'طلبك <strong class="js-order-id"></strong> جاهز في واتساب. أرسله وسنرد عليك برسوم التوصيل والإجمالي المطلوب تحويله.'),
    (">WhatsApp didn't open? Tap here<", '>لم يفتح واتساب؟ اضغط هنا<'),
    ('<dt>Subtotal</dt>', '<dt>المجموع</dt>'),
    ('<dt>Delivery</dt>', '<dt>التوصيل</dt>'),
    ('<dt>Total</dt>', '<dt>الإجمالي</dt>'),
    ('id="toCheckout">Checkout</button>', 'id="toCheckout">إتمام الطلب</button>'),

    # Colour picker
    ('<legend>Colour: <strong id="pmColorName"></strong></legend>', '<legend>اللون: <strong id="pmColorName"></strong></legend>'),
    ('<label>Which colour would you like?<input id="pmCustomInput" maxlength="60" placeholder="e.g. pastel pink, sage green">',
     '<label>ما اللون الذي تريده؟<input id="pmCustomInput" maxlength="60" placeholder="مثلاً وردي فاتح، أخضر زيتي">'),

    # Footer
    ('aria-label="WORX Kids — back to top"', 'aria-label="WORX Kids — العودة للأعلى"'),
    ('<p>Looking for kitchens or dressing rooms? Visit <a href="https://worxegypt.com/">WORX Kitchen &amp; Dressing</a>.</p>',
     '<p>تبحث عن مطابخ أو غرف ملابس؟ زر <a href="https://worxegypt.com/ar.html">WORX للمطابخ وغرف الملابس</a>.</p>'),
    ('WORX Kids — All rights reserved.', 'WORX Kids — جميع الحقوق محفوظة.'),
    ('aria-label="Chat with WORX Kids on WhatsApp"', 'aria-label="تحدث مع WORX Kids على واتساب"'),
]


def main():
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    missing = [en for en, _ in PAIRS if en not in html]
    if missing:
        raise SystemExit('English text not found in index.html (update tools/build_ar.py):\n  ' + '\n  '.join(missing))
    for en, ar in PAIRS:
        html = html.replace(en, ar)
    (ROOT / 'ar.html').write_text(html, encoding='utf-8')
    print(f'Wrote ar.html ({len(PAIRS)} translations)')


if __name__ == '__main__':
    main()
