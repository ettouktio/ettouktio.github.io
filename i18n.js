/* Portfolio translations — Arabic (default), English, French.
   Every visible string AND every assistive string (alt, aria-label, placeholder, title)
   has a key in all three dictionaries. Language is persisted in LocalStorage key "lang". */
(function () {
  'use strict';

  var T = {
    ar: {
      'page.title': 'اسامة التكتي — مطوّر ويب وصانع منتجات رقمية',
      'meta.description': 'مطوّر ويب وصانع منتجات رقمية. أبني أدوات عربية بسيطة وسريعة تعمل دون حسابات أو تتبّع — مركز اليومية ومساحة العمل الرقمية.',
      'skip.link': 'تجاوز إلى المحتوى',
      'nav.aria': 'التنقل الرئيسي',
      'nav.work': 'الأعمال',
      'nav.method': 'المنهجية',
      'nav.security': 'الأمن',
      'nav.about': 'عنّي',
      'nav.cases': 'دراسات الحالة',
      'nav.contact': 'تواصل',
      'lang.aria': 'اختيار اللغة',
      'theme.toggle': 'تبديل الوضع الفاتح والداكن',
      'menu.open': 'فتح القائمة',
      'menu.close': 'إغلاق القائمة',

      'hero.available': 'متاح للمشاريع الجديدة',
      'hero.title': 'أبني <span class="accent">أنظمة ويب هادئة</span><br>تعمل دون اتصال',
      'hero.lead': 'مطوّر ويب وصانع منتجات رقمية. أحوّل الأفكار اليومية إلى <b>أدوات عربية بسيطة وسريعة</b> تعمل في المتصفح — دون حسابات، ودون تتبّع، وبياناتك تبقى على جهازك.',
      'hero.explore_work': 'استكشف أعمالي',
      'hero.contact_me': 'راسلني',
      'hero.stat_products': 'مشاريع منشورة',
      'hero.stat_offline': 'بدون خادم',
      'hero.stat_tracking': 'تتبّع',

      'showcase.daily': 'مركز اليومية',
      'showcase.daily_desc': 'لوحة يومية تجمع العبادات والعادات والمهام والتركيز في مكان واحد.',
      'showcase.daily_alt': 'لقطة شاشة من لوحة مركز اليومية — العرض التفصيلي',
      'showcase.workspace': 'مساحة العمل الرقمية',
      'showcase.workspace_desc': 'من الفكرة إلى أول بيع: أفكار، تقييم، بناء، تسويق، ومبيعات.',
      'showcase.workspace_alt': 'لقطة شاشة من مساحة العمل الرقمية — العرض التفصيلي',
      'showcase.dhikr': 'عدّاد الأذكار',
      'showcase.dhikr_desc': 'عدّاد أذكار هادئ مع قراءة صوتية للذكر وعدّاد عائم فوق أي موقع.',
      'showcase.dhikr_alt': 'لقطة شاشة من عدّاد الأذكار — العرض التفصيلي',

      'work.label': 'SELECTED WORK',
      'work.title': 'أعمال مختارة',
      'work.desc': 'أربعة مشاريع مبنيّة بالكامل — ثلاثة منتجات من الفكرة إلى الإطلاق، ومكتبة مخططات UML للنمذجة والتوثيق.',
      'work.kicker1': 'PRODUCTIVITY · PWA · OFFLINE-FIRST',
      'work.kicker2': 'BUSINESS · PWA · OFFLINE-FIRST',
      'work.p1_title': 'مركز اليومية <span class="title-alt">Daily Command Center</span>',
      'work.p1_desc': 'لوحة قيادة يومية تجمع العبادات والعادات والمهام والتركيز والأهداف في مكان واحد، مع مراجعة يومية وأسبوعية وإحصاءات تراكمية — 100% محلية.',
      'work.p1_f1': 'مصفوفة أيزنهاور، بومودورو، وأهداف 90 يوماً',
      'work.p1_f2': 'نتيجة يومية مركّبة (عبادات 40% · عادات 30% · مهام 20% · تركيز 10%) وسلاسل استمرار للعبادات والعادات',
      'work.p1_f3': 'تصدير واستيراد البيانات — دون خادم، ملكيتك كاملة',
      'work.p1_f4': 'تصميم هادئ احترافي بنظام كحلي ورمادي، مع خط أميري للقرآن',
      'work.p1_alt': 'لقطة شاشة من تطبيق مركز اليومية',
      'work.p2_title': 'مساحة العمل الرقمية <span class="title-alt">Digital Product Workspace</span>',
      'work.p2_desc': 'مسار متكامل لصانع المنتجات الرقمية: من استكشاف الفكرة وتقييمها إلى بناء المنتج وتسويقه ومتابعة أول مبيعاته — في تطبيق يعمل دون اتصال.',
      'work.p2_f1': '32 فكرة منتج + أداة تقييم من 25 نقطة',
      'work.p2_f2': '17 نموذجاً جاهزاً، خطة بناء 30 يوماً، وخطة تسويق 90 يوماً',
      'work.p2_f3': 'متابعة المؤشرات وقائمة إطلاق من 28 خطوة مع 12 فحصاً ما قبل الإطلاق',
      'work.p2_f4': 'واجهة داكنة/فاتحة في نظام تصميم احترافي واحد كحلي ورمادي',
      'work.p2_alt': 'لقطة شاشة من تطبيق مساحة العمل الرقمية',
      'work.kicker3': 'WORSHIP · VOICE-OVER · CROSS-SITE',
      'work.p3_title': 'عدّاد الأذكار <span class="title-alt">Dhikr Counter</span>',
      'work.p3_desc': 'عدّاد أذكار هادئ بلا مشتّتات: 28 ذكرًا في 6 تصنيفات، قراءة صوتية عربية لكل ذكر بسرعة خاصة به، وعدّاد عائم يعمل فوق أي موقع.',
      'work.p3_f1': 'عدّ يدوي (مسافة/Enter) وعدّ تلقائي بفاصل 0.4–10 ثوانٍ يتوقف تلقائيًا عند الهدف',
      'work.p3_f2': 'قراءة صوتية عربية (Web Speech API) بسرعة 0.5–2× محفوظة لكل ذكر على حدة',
      'work.p3_f3': 'عدّاد عائم يُسحب داخل الصفحة + إضافة متصفح تعمل فوق يوتيوب وجوجل + نافذة سطح مكتب عائمة فوق كل شيء',
      'work.p3_f4': 'مظهر فاتح/داكن/بني، وضع تركيز، وسجل إحصاءات — بدون خادم ولا حسابات',
      'work.p3_alt': 'لقطة شاشة من تطبيق عدّاد الأذكار',
      'work.kicker4': 'UML · MODELING · DOCUMENTATION',
      'work.p4_title': 'مخططات UML <span class="title-alt">Sequence · Class · Use Case</span>',
      'work.p4_desc': 'مكتبة مخططات UML احترافية توثّق الأنظمة قبل كتابة سطر واحد من الكود: مخططات التسلسل لسلوك التدفق، ومخططات الكلاس لبناء البيانات والعلاقات، ومخططات حالة الاستخدام لاحتياجات المستخدم.',
      'work.p4_f1': 'مخطط تسلسل بخطوط حياة ورسائل متسلسلة وردود غير متزامنة',
      'work.p4_f2': 'مخطط كلاس بخصائص وعمليات وعلاقات الارتباط والوراثة',
      'work.p4_f3': 'مخطط حالة استخدام بفاعلين ونطاق نظام ومحددات عامة',
      'work.p4_f4': 'SVG خفيف بواجهة تتكيف مع الوضع الفاتح والداكن — بلا خادم',
      'work.p4_alt': 'مكتبة مخططات UML: مخططات تسلسل وكلاس وحالة الاستخدام',
      'work.view_diagrams': 'استعرض المخططات',
      'work.live_demo': 'عرض مباشر',
      'work.source_code': 'الكود على GitHub',
      'work.case_study': 'دراسة الحالة',

      'method.label': 'HOW I BUILD',
      'method.title': 'المنهجية قبل الأدوات',
      'method.desc': 'ثلاثة مبادئ بسيطة تحكم كل قرار تصميمي وتقني.',
      'method.c1_title': 'الأنظمة قبل الحماس',
      'method.c1_desc': 'الانتظام أهم من الشدة. أبني أدوات تجعل الفعل الصحيح هو الفعل الأسهل، كل يوم — بومودورو، حظر الوقت، مراجعات صغيرة.',
      'method.c2_title': 'الخصوصية أولاً',
      'method.c2_desc': 'لا حسابات، لا تتبّع، ولا خادم. بياناتك تُحفظ في متصفحك، ويمكنك تصديرها متى شئت. ملكيتك كاملة، واستقلالك مضمون.',
      'method.c3_title': 'البساطة الهندسية',
      'method.c3_desc': 'صفحة واحدة، بلا أطر عمل ثقيلة. سرعة عالية، كود مقروء، ووصولية من اليوم الأول. أقل كود = أقل أخطاء = صيانة أسهل.',

      'security.label': 'SECURITY · BUG BOUNTY',
      'security.title': 'الفكر الأمني مدمّج في كل بناء',
      'security.desc': 'باحث عن الثغرات عبر منصات Bug Bounty — من بينها برنامج PayPal — بمنهجية إفصاح مسؤولة: من الاستكشاف والتحقق إلى التقرير والمتابعة حتى الإصلاح.',
      'security.log_name': 'disclosure.log',
      'security.k_scope': 'النطاق',
      'security.v_scope': 'WEB · API · AUTH',
      'security.k_method': 'المنهجية',
      'security.v_method': 'RECON → VALIDATE → REPORT',
      'security.k_process': 'الإجراء',
      'security.v_process': 'RESPONSIBLE DISCLOSURE',
      'security.k_platforms': 'المنصات',
      'security.v_platforms': 'HACKERONE · PAYPAL PROGRAM',
      'security.p1_title': 'إفصاح مسؤول',
      'security.p1_desc': 'تقارير واضحة قابلة لإعادة الإنتاج، تنسيق مباشر مع فريق المنتج، ومتابعة مستمرة حتى نشر الإصلاح.',
      'security.p2_title': 'تحقق بلا ضرر',
      'security.p2_desc': 'استكشاف ورسم لسطح الهجوم والتحقق من الأثر على بيانات المستخدمين الحقيقيين — دون تعطيل أو وصول غير مصرّح.',
      'security.p3_title': 'أمن منذ التصميم',
      'security.p3_desc': 'أدوات بلا خادم ولا حسابات ولا تتبّع — بيانات محلية بالكامل، فيقلّ سطح الهجوم منذ السطر الأول للكود.',

      'about.label': 'ABOUT',
      'about.title': 'أهلاً، أنا اسامة.',
      'about.para1': 'مطوّر ويب مهتم بتقاطع <strong>البرمجة</strong> مع <strong>الإنتاجية والعبادة</strong>. بدأت بأدوات أحتاجها بنفسي، ثم أصبحت أبنيها للجميع: واجهات عربية أنيقة، منطق واضح، وتجربة تعمل حتى بلا إنترنت.',
      'about.para2': 'أؤمن أن أفضل منتج هو الذي يختفي خلف هدف المستخدم. لذلك أركّز على <strong>أقل عدد من الخطوات</strong>، و<strong>أوضح واجهة</strong>، و<strong>أسرع تحميل</strong>.',
      'about.skills': 'المهارات',
      'about.s1_title': 'تطوير واجهات',
      'about.s1_desc': 'واجهات RTL سريعة ومتجاوبة، ومتاحة بلوحة المفاتيح.',
      'about.s2_title': 'تصميم منتجات',
      'about.s2_desc': 'من تدفّق المستخدم إلى نظام تصميم متسق وقابل للتوسّع.',
      'about.s3_title': 'نشر وتوثيق',
      'about.s3_desc': 'GitHub Pages، PWA، README احترافي، وفحوصات CI تلقائية.',
      'about.s4_title': 'عمل طويل الأمد',
      'about.s4_desc': 'الأدوات الصغيرة المستخدمة يومياً أفضل من المشاريع الكبيرة التي تُنسى.',

      'contact.title': 'لديك فكرة؟ لنحوّلها إلى نظام.',
      'contact.desc': 'مفتوح لمشاريع الويب، وبناء المنتجات الرقمية، وتحسين الأدوات القائمة. أخبرني بما تحتاجه وسأعود إليك.',
      'contact.form_aria': 'مساعدة إعداد رسالة البريد',
      'contact.f_name': 'اسمك',
      'contact.f_name_ph': 'مثال: أحمد',
      'contact.f_type': 'نوع المشروع',
      'contact.f_type_ph': 'اختر نوعاً',
      'contact.opt_web': 'مشروع ويب',
      'contact.opt_product': 'منتج رقمي',
      'contact.opt_improve': 'تحسين أداة قائمة',
      'contact.opt_other': 'أخرى',
      'contact.f_desc': 'وصف مختصر',
      'contact.f_desc_ph': 'حدّثني عن فكرتك في سطرين…',
      'contact.f_submit': 'أعدّ بريدي',
      'contact.f_note': 'هذا الزر يفتح تطبيق البريد لديك فقط — لا يُرسَل شيء، ولا يُخزَّن أي شيء في هذا الموقع.',

      'footer.aria': 'روابط التذييل',
      'footer.email': 'البريد الإلكتروني',
      'footer.daily_center': 'مركز اليومية',
      'footer.workspace': 'مساحة العمل الرقمية',
      'footer.dhikr': 'عدّاد الأذكار',
      'footer.tagline': 'مطوّر ويب وصانع منتجات رقمية — أبني أدوات عربية بسيطة تعمل دون حسابات أو تتبّع.',
      'footer.diagrams': 'المخططات',
      'footer.back_top': '↑ أعلى الصفحة',

      'page404.title': 'الصفحة غير موجودة — اسامة التكتي',
      'page404.h1': '404 — الصفحة غير موجودة',
      'page404.text': 'الرابط الذي تحاول الوصول إليه غير متاح أو تم نقله. عد إلى الصفحة الرئيسية واستكشف الأعمال.',
      'page404.home': 'الصفحة الرئيسية'
    },
    en: {
      'page.title': 'Oussama Ettoukti — Web Developer & Digital Product Maker',
      'meta.description': 'Web developer & digital product maker. I build simple, fast Arabic tools that work without accounts or tracking — Daily Command Center & Digital Product Workspace.',
      'skip.link': 'Skip to content',
      'nav.aria': 'Main navigation',
      'nav.work': 'Work',
      'nav.method': 'Method',
      'nav.security': 'Security',
      'nav.about': 'About',
      'nav.cases': 'Case studies',
      'nav.contact': 'Contact',
      'lang.aria': 'Choose language',
      'theme.toggle': 'Toggle light and dark theme',
      'menu.open': 'Open menu',
      'menu.close': 'Close menu',

      'hero.available': 'Available for new projects',
      'hero.title': 'I build <span class="accent">calm web systems</span><br>that work offline',
      'hero.lead': 'Web developer &amp; digital product maker. I turn everyday ideas into <b>simple, fast Arabic tools</b> that run in the browser — no accounts, no tracking, and your data stays on your device.',
      'hero.explore_work': 'Explore my work',
      'hero.contact_me': 'Email me',
      'hero.stat_products': 'Published projects',
      'hero.stat_offline': 'Serverless',
      'hero.stat_tracking': 'Tracking',

      'showcase.daily': 'Daily Command Center',
      'showcase.daily_desc': 'A daily dashboard that brings worship, habits, tasks and focus together in one place.',
      'showcase.daily_alt': 'Screenshot of the Daily Command Center dashboard — detail view',
      'showcase.workspace': 'Digital Product Workspace',
      'showcase.workspace_desc': 'From idea to first sales: ideas, evaluation, building, marketing and sales.',
      'showcase.workspace_alt': 'Screenshot of the Digital Product Workspace — detail view',
      'showcase.dhikr': 'Dhikr Counter',
      'showcase.dhikr_desc': 'A calm dhikr counter with Arabic voice-over and a floating counter over any site.',
      'showcase.dhikr_alt': 'Screenshot of the Dhikr Counter — detail view',

      'work.label': 'SELECTED WORK',
      'work.title': 'Selected Work',
      'work.desc': 'Four projects built end to end — three products from idea to launch, plus a UML diagram library for modeling and documentation.',
      'work.kicker1': 'PRODUCTIVITY · PWA · OFFLINE-FIRST',
      'work.kicker2': 'BUSINESS · PWA · OFFLINE-FIRST',
      'work.p1_title': 'Daily Command Center <span class="title-alt">مركز اليومية</span>',
      'work.p1_desc': 'A daily dashboard that brings worship, habits, tasks, focus and goals together in one place, with daily and weekly reviews and cumulative stats — 100% local.',
      'work.p1_f1': 'Eisenhower matrix, Pomodoro and 90-day goals',
      'work.p1_f2': 'A composite daily score (worship 40% · habits 30% · tasks 20% · focus 10%) and streaks for worship and habits',
      'work.p1_f3': 'Export and import your data — no server, full ownership',
      'work.p1_f4': 'Calm professional design in the navy &amp; slate system, with the Amiri font for the Quran',
      'work.p1_alt': 'Screenshot of the Daily Command Center dashboard',
      'work.p2_title': 'Digital Product Workspace <span class="title-alt">مساحة العمل الرقمية</span>',
      'work.p2_desc': 'A complete path for digital product makers: from exploring and evaluating an idea to building the product, marketing it and tracking your first sales — in one app that works offline.',
      'work.p2_f1': '32 product ideas + a 25-point evaluation tool',
      'work.p2_f2': '17 ready templates, a 30-day build plan and a 90-day marketing plan',
      'work.p2_f3': 'KPI tracking and a 28-step launch checklist with 12 pre-launch checks',
      'work.p2_f4': 'Dark/light interface in one professional navy &amp; slate design system',
      'work.p2_alt': 'Screenshot of the Digital Product Workspace dashboard',
      'work.kicker3': 'WORSHIP · VOICE-OVER · CROSS-SITE',
      'work.p3_title': 'Dhikr Counter <span class="title-alt">عدّاد الأذكار</span>',
      'work.p3_desc': 'A calm, distraction-free dhikr counter: 28 dhikr in 6 categories, Arabic voice-over with a per-dhikr speed, and a floating counter that works over any website.',
      'work.p3_f1': 'Manual tapping (Space/Enter) and automatic counting from 0.4s to 10s, auto-stopping at the target',
      'work.p3_f2': 'Arabic text-to-speech (Web Speech API) at 0.5–2× — the speed is saved for each dhikr',
      'work.p3_f3': 'Draggable in-page counter + a browser extension over YouTube and Google + an always-on-top desktop window',
      'work.p3_f4': 'Light/dark/sepia themes, focus mode and stats history — no server, no accounts',
      'work.p3_alt': 'Screenshot of the Dhikr Counter app',
      'work.kicker4': 'UML · MODELING · DOCUMENTATION',
      'work.p4_title': 'UML Diagrams <span class="title-alt">Sequence · Class · Use Case</span>',
      'work.p4_desc': 'A professional UML diagram library that documents systems before a single line of code is written: sequence diagrams for flow behaviour, class diagrams for data structure and relationships, and use case diagrams for user needs.',
      'work.p4_f1': 'Sequence diagram with lifelines, ordered messages and async replies',
      'work.p4_f2': 'Class diagram with attributes, operations, association and inheritance',
      'work.p4_f3': 'Use case diagram with actors, a system boundary and generalisations',
      'work.p4_f4': 'Lightweight SVG that adapts to light and dark mode — no server',
      'work.p4_alt': 'UML diagram library: sequence, class and use case diagrams',
      'work.view_diagrams': 'View the diagrams',
      'work.live_demo': 'Live Demo',
      'work.source_code': 'Code on GitHub',
      'work.case_study': 'Read the case study',

      'method.label': 'HOW I BUILD',
      'method.title': 'Method before tools',
      'method.desc': 'Three simple principles guide every design and technical decision.',
      'method.c1_title': 'Systems before enthusiasm',
      'method.c1_desc': 'Consistency beats intensity. I build tools that make the right action the easiest one, every day — Pomodoro, time blocking, small reviews.',
      'method.c2_title': 'Privacy first',
      'method.c2_desc': 'No accounts, no tracking, no server. Your data is stored in your browser, and you can export it whenever you want. Full ownership, guaranteed independence.',
      'method.c3_title': 'Engineering simplicity',
      'method.c3_desc': 'One page, no heavy frameworks. High speed, readable code, and accessibility from day one. Less code = fewer bugs = easier maintenance.',

      'security.label': 'SECURITY · BUG BOUNTY',
      'security.title': 'Security thinking, built in',
      'security.desc': 'Bug bounty researcher across programs including PayPal on HackerOne, with a responsible disclosure process: from reconnaissance and validation to reporting and follow-up until remediation.',
      'security.log_name': 'disclosure.log',
      'security.k_scope': 'SCOPE',
      'security.v_scope': 'WEB · API · AUTH',
      'security.k_method': 'METHOD',
      'security.v_method': 'RECON → VALIDATE → REPORT',
      'security.k_process': 'PROCESS',
      'security.v_process': 'RESPONSIBLE DISCLOSURE',
      'security.k_platforms': 'PLATFORMS',
      'security.v_platforms': 'HACKERONE · PAYPAL PROGRAM',
      'security.p1_title': 'Responsible disclosure',
      'security.p1_desc': 'Clear, reproducible reports, direct coordination with the product team, and continuous follow-up until the fix ships.',
      'security.p2_title': 'Harmless validation',
      'security.p2_desc': 'Reconnaissance and attack-surface mapping, validating impact on real user data — without disruption or unauthorized access.',
      'security.p3_title': 'Secure by design',
      'security.p3_desc': 'No servers, no accounts, no tracking — fully local data, so the attack surface shrinks from the first line of code.',

      'about.label': 'ABOUT',
      'about.title': 'Hi, I\'m Oussama.',
      'about.para1': 'A web developer interested in the intersection of programming with productivity and worship. I started with tools I needed myself, then began building them for everyone: elegant Arabic interfaces, clear logic, and an experience that works even offline.',
      'about.para2': 'I believe the best product is the one that disappears behind the user’s goal. So I focus on the fewest steps, the clearest interface, and the fastest load.',
      'about.skills': 'Skills',
      'about.s1_title': 'Interface Development',
      'about.s1_desc': 'Fast, responsive RTL interfaces, accessible by keyboard.',
      'about.s2_title': 'Product Design',
      'about.s2_desc': 'From user flow to a consistent, scalable design system.',
      'about.s3_title': 'Publishing &amp; Documentation',
      'about.s3_desc': 'GitHub Pages, PWA, professional README, and automated CI checks.',
      'about.s4_title': 'Long-Term Work',
      'about.s4_desc': 'Small tools used daily beat big projects that get forgotten.',

      'contact.title': 'Have an idea? Let\'s turn it into a system.',
      'contact.desc': 'Open to web projects, building digital products, and improving existing tools. Tell me what you need and I\'ll get back to you.',
      'contact.form_aria': 'Email enquiry helper',
      'contact.f_name': 'Your name',
      'contact.f_name_ph': 'e.g. Ahmed',
      'contact.f_type': 'Project type',
      'contact.f_type_ph': 'Choose a type',
      'contact.opt_web': 'Web project',
      'contact.opt_product': 'Digital product',
      'contact.opt_improve': 'Improve an existing tool',
      'contact.opt_other': 'Other',
      'contact.f_desc': 'Short description',
      'contact.f_desc_ph': 'Tell me about your idea in two lines…',
      'contact.f_submit': 'Prepare my email',
      'contact.f_note': 'This button only opens your email app — nothing is sent, and nothing is stored on this site.',

      'footer.aria': 'Footer links',
      'footer.email': 'Email',
      'footer.daily_center': 'Daily Command Center',
      'footer.workspace': 'Digital Product Workspace',
      'footer.dhikr': 'Dhikr Counter',
      'footer.tagline': 'Web developer &amp; digital product maker — I build simple Arabic tools with no accounts and no tracking.',
      'footer.diagrams': 'Diagrams',
      'footer.back_top': '↑ Back to top',

      'page404.title': '404 — Page not found — Oussama Ettoukti',
      'page404.h1': '404 — Page not found',
      'page404.text': 'The link you are trying to reach is unavailable or has moved. Go back to the home page and explore the work.',
      'page404.home': 'Home'
    },

    fr: {
      'page.title': 'Oussama Ettoukti — Développeur web et créateur de produits numériques',
      'meta.description': 'Développeur web et créateur de produits numériques. Je crée des outils arabes simples et rapides qui fonctionnent sans compte ni suivi — Daily Command Center et Digital Product Workspace.',
      'skip.link': 'Aller au contenu',
      'nav.aria': 'Navigation principale',
      'nav.work': 'Travaux',
      'nav.method': 'Méthode',
      'nav.security': 'Sécurité',
      'nav.about': 'À propos',
      'nav.cases': 'Études de cas',
      'nav.contact': 'Contact',
      'lang.aria': 'Choisir la langue',
      'theme.toggle': 'Basculer thème clair et sombre',
      'menu.open': 'Ouvrir le menu',
      'menu.close': 'Fermer le menu',

      'hero.available': 'Disponible pour de nouveaux projets',
      'hero.title': 'Je conçois des <span class="accent">systèmes web calmes</span><br>qui fonctionnent hors ligne',
      'hero.lead': 'Développeur web et créateur de produits numériques. Je transforme les idées du quotidien en <b>outils arabes simples et rapides</b> qui fonctionnent dans le navigateur — sans compte, sans suivi, et vos données restent sur votre appareil.',
      'hero.explore_work': 'Découvrir mes travaux',
      'hero.contact_me': 'M’écrire',
      'hero.stat_products': 'Projets publiés',
      'hero.stat_offline': 'Sans serveur',
      'hero.stat_tracking': 'Suivi',

      'showcase.daily': 'Daily Command Center',
      'showcase.daily_desc': 'Un tableau de bord quotidien qui réunit culte, habitudes, tâches et concentration en un seul endroit.',
      'showcase.daily_alt': 'Capture d’écran du tableau de bord Daily Command Center — vue détaillée',
      'showcase.workspace': 'Digital Product Workspace',
      'showcase.workspace_desc': 'De l’idée à la première vente : idées, évaluation, construction, marketing et ventes.',
      'showcase.workspace_alt': 'Capture d’écran du Digital Product Workspace — vue détaillée',
      'showcase.dhikr': 'Dhikr Counter',
      'showcase.dhikr_desc': 'Un compteur de dhikr calme avec voix arabe et compteur flottant sur n’importe quel site.',
      'showcase.dhikr_alt': 'Capture d’écran du Dhikr Counter — vue détaillée',

      'work.label': 'TRAVAUX SÉLECTIONNÉS',
      'work.title': 'Projets sélectionnés',
      'work.desc': 'Quatre projets construits de bout en bout — trois produits de l’idée au lancement, plus une bibliothèque de diagrammes UML pour la modélisation et la documentation.',
      'work.kicker1': 'PRODUCTIVITY · PWA · OFFLINE-FIRST',
      'work.kicker2': 'BUSINESS · PWA · OFFLINE-FIRST',
      'work.p1_title': 'Daily Command Center <span class="title-alt">مركز اليومية</span>',
      'work.p1_desc': 'Un tableau de bord quotidien qui réunit culte, habitudes, tâches, concentration et objectifs en un seul endroit, avec bilans quotidiens et hebdomadaires et statistiques cumulatives — 100 % local.',
      'work.p1_f1': 'Matrice d’Eisenhower, Pomodoro et objectifs de 90 jours',
      'work.p1_f2': 'Un score quotidien composite (culte 40 % · habitudes 30 % · tâches 20 % · concentration 10 %) et des séries pour le culte et les habitudes',
      'work.p1_f3': 'Exportez et importez vos données — sans serveur, pleine propriété',
      'work.p1_f4': 'Un design calme et professionnel dans le système bleu nuit et ardoise, avec la police Amiri pour le Coran',
      'work.p1_alt': 'Capture d’écran du tableau de bord Daily Command Center',
      'work.p2_title': 'Digital Product Workspace <span class="title-alt">مساحة العمل الرقمية</span>',
      'work.p2_desc': 'Un parcours complet pour les créateurs de produits numériques : de l’exploration et de l’évaluation d’une idée à la construction du produit, à son marketing et au suivi de vos premières ventes — dans une application qui fonctionne hors ligne.',
      'work.p2_f1': '32 idées de produits + un outil d’évaluation en 25 points',
      'work.p2_f2': '17 modèles prêts, un plan de construction de 30 jours et un plan marketing de 90 jours',
      'work.p2_f3': 'Suivi des indicateurs et une checklist de lancement en 28 étapes avec 12 vérifications avant lancement',
      'work.p2_f4': 'Interface claire/sombre dans un seul système de design professionnel bleu nuit et ardoise',
      'work.p2_alt': 'Capture d’écran de l’application Digital Product Workspace',
      'work.kicker3': 'ADORATION · SYNTHÈSE VOCALE · TOUS LES SITES',
      'work.p3_title': 'Dhikr Counter <span class="title-alt">عدّاد الأذكار</span>',
      'work.p3_desc': 'Un compteur de dhikr calme et sans distraction : 28 dhikr en 6 catégories, voix arabe avec une vitesse propre à chaque dhikr, et un compteur flottant utilisable sur n’importe quel site.',
      'work.p3_f1': 'Comptage manuel (Espace/Entrée) et automatique de 0,4 s à 10 s, arrêt automatique à l’objectif',
      'work.p3_f2': 'Synthèse vocale arabe (Web Speech API) de 0,5× à 2× — la vitesse est enregistrée pour chaque dhikr',
      'work.p3_f3': 'Compteur glissable dans la page + extension navigateur sur YouTube et Google + fenêtre de bureau toujours au premier plan',
      'work.p3_f4': 'Thèmes clair/sombre/sépia, mode concentration et historique — sans serveur ni compte',
      'work.p3_alt': 'Capture d’écran de l’application Dhikr Counter',
      'work.kicker4': 'UML · MODÉLISATION · DOCUMENTATION',
      'work.p4_title': 'Diagrammes UML <span class="title-alt">Séquence · Classes · Cas d’utilisation</span>',
      'work.p4_desc': 'Une bibliothèque professionnelle de diagrammes UML qui documente les systèmes avant d’écrire une seule ligne de code : diagrammes de séquence pour le flux, diagrammes de classes pour les données et les relations, et diagrammes de cas d’utilisation pour les besoins de l’utilisateur.',
      'work.p4_f1': 'Diagramme de séquence avec lignes de vie, messages ordonnés et réponses asynchrones',
      'work.p4_f2': 'Diagramme de classes avec attributs, opérations, associations et héritage',
      'work.p4_f3': 'Diagramme de cas d’utilisation avec acteurs, frontière du système et généralisations',
      'work.p4_f4': 'SVG léger qui s’adapte au thème clair et sombre — sans serveur',
      'work.p4_alt': 'Bibliothèque de diagrammes UML : séquence, classes et cas d’utilisation',
      'work.view_diagrams': 'Voir les diagrammes',
      'work.live_demo': 'Démo en ligne',
      'work.source_code': 'Code sur GitHub',
      'work.case_study': 'Lire l’étude de cas',

      'method.label': 'MA MÉTHODE',
      'method.title': 'La méthode avant les outils',
      'method.desc': 'Trois principes simples guident chaque décision de design et de technique.',
      'method.c1_title': 'Les systèmes avant l’enthousiasme',
      'method.c1_desc': 'La régularité bat l’intensité. Je crée des outils qui rendent la bonne action la plus simple, chaque jour — Pomodoro, time blocking, petites revues.',
      'method.c2_title': 'La confidentialité d’abord',
      'method.c2_desc': 'Pas de comptes, pas de suivi, pas de serveur. Vos données sont stockées dans votre navigateur et vous pouvez les exporter quand vous voulez. Propriété totale, indépendance garantie.',
      'method.c3_title': 'Simplicité technique',
      'method.c3_desc': 'Une seule page, sans frameworks lourds. Haute vitesse, code lisible et accessibilité dès le premier jour. Moins de code = moins de bugs = maintenance plus simple.',

      'security.label': 'SECURITY · BUG BOUNTY',
      'security.title': 'La sécurité, dès la conception',
      'security.desc': 'Chercheur de vulnérabilités dans des programmes dont celui de PayPal via HackerOne, avec un processus de divulgation responsable : de la reconnaissance et de la validation jusqu\'au rapport et au suivi de la remédiation.',
      'security.log_name': 'disclosure.log',
      'security.k_scope': 'PORTÉE',
      'security.v_scope': 'WEB · API · AUTH',
      'security.k_method': 'MÉTHODE',
      'security.v_method': 'RECON → VALIDATE → REPORT',
      'security.k_process': 'PROCESSUS',
      'security.v_process': 'RESPONSIBLE DISCLOSURE',
      'security.k_platforms': 'PLATEFORMES',
      'security.v_platforms': 'HACKERONE · PAYPAL PROGRAM',
      'security.p1_title': 'Divulgation responsable',
      'security.p1_desc': 'Des rapports clairs et reproductibles, une coordination directe avec l\'équipe produit et un suivi continu jusqu\'à la publication du correctif.',
      'security.p2_title': 'Validation sans dommage',
      'security.p2_desc': 'Reconnaissance et cartographie de la surface d\'attaque, validation de l\'impact sur les données réelles — sans interruption ni accès non autorisé.',
      'security.p3_title': 'Sécurité dès la conception',
      'security.p3_desc': 'Pas de serveur, pas de compte, pas de suivi — des données entièrement locales, la surface d\'attaque réduite dès la première ligne de code.',

      'about.label': 'À PROPOS',
      'about.title': 'Bonjour, je suis Oussama.',
      'about.para1': 'Développeur web intéressé par l’intersection du <strong>code</strong> avec la <strong>productivité et le culte</strong>. J’ai commencé par des outils dont j’avais besoin, puis je les ai construits pour tous : des interfaces arabes élégantes, une logique claire et une expérience qui fonctionne même hors ligne.',
      'about.para2': 'Je crois que le meilleur produit disparaît derrière l’objectif de l’utilisateur. Je me concentre donc sur <strong>moins d’étapes</strong>, une <strong>interface plus claire</strong> et un <strong>chargement plus rapide</strong>.',
      'about.skills': 'Compétences',
      'about.s1_title': 'Développement d’interfaces',
      'about.s1_desc': 'Des interfaces RTL rapides, responsives et accessibles au clavier.',
      'about.s2_title': 'Design de produit',
      'about.s2_desc': 'Du parcours utilisateur à un système de design cohérent et évolutif.',
      'about.s3_title': 'Mise en ligne et documentation',
      'about.s3_desc': 'GitHub Pages, PWA, README professionnel et vérifications CI automatisées.',
      'about.s4_title': 'Travail durable',
      'about.s4_desc': 'De petits outils utilisés chaque jour valent mieux que de grands projets oubliés.',

      'contact.title': 'Une idée ? Transformons-la en système.',
      'contact.desc': 'Ouvert aux projets web, à la création de produits numériques et à l’amélioration d’outils existants. Dites-moi ce dont vous avez besoin et je vous répondrai.',
      'contact.form_aria': 'Assistant de message e-mail',
      'contact.f_name': 'Votre nom',
      'contact.f_name_ph': 'ex. Ahmed',
      'contact.f_type': 'Type de projet',
      'contact.f_type_ph': 'Choisissez un type',
      'contact.opt_web': 'Projet web',
      'contact.opt_product': 'Produit numérique',
      'contact.opt_improve': 'Améliorer un outil existant',
      'contact.opt_other': 'Autre',
      'contact.f_desc': 'Description courte',
      'contact.f_desc_ph': 'Parlez-moi de votre idée en deux lignes…',
      'contact.f_submit': 'Préparer mon e-mail',
      'contact.f_note': 'Ce bouton ouvre uniquement votre application e-mail — rien n’est envoyé et rien n’est stocké sur ce site.',

      'footer.aria': 'Liens de pied de page',
      'footer.email': 'E-mail',
      'footer.daily_center': 'Daily Command Center',
      'footer.workspace': 'Digital Product Workspace',
      'footer.dhikr': 'Dhikr Counter',
      'footer.tagline': 'Développeur web et créateur de produits numériques — je crée des outils arabes simples, sans compte ni suivi.',
      'footer.diagrams': 'Diagrammes',
      'footer.back_top': '↑ Haut de page',

      'page404.title': '404 — Page introuvable — Oussama Ettoukti',
      'page404.h1': '404 — Page introuvable',
      'page404.text': 'Le lien que vous essayez d’ouvrir est indisponible ou a été déplacé. Retournez à la page d’accueil et découvrez les travaux.',
      'page404.home': 'Accueil'
    }
  };

  var LANGS = ['ar', 'en', 'fr'];
  var current = 'ar';

  function dict(lang) { return T[lang] || T.ar; }

  function t(key) {
    var d = dict(current);
    return Object.prototype.hasOwnProperty.call(d, key) ? d[key] : (T.ar[key] || '');
  }

  function apply(lang) {
    if (LANGS.indexOf(lang) === -1) lang = 'ar';
    current = lang;
    var d = dict(lang);
    var root = document.documentElement;

    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(d, key)) el.innerHTML = d[key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (Object.prototype.hasOwnProperty.call(d, key)) el.setAttribute('aria-label', d[key]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (Object.prototype.hasOwnProperty.call(d, key)) el.setAttribute('alt', d[key]);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (Object.prototype.hasOwnProperty.call(d, key)) el.setAttribute('placeholder', d[key]);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-title');
      if (Object.prototype.hasOwnProperty.call(d, key)) el.setAttribute('title', d[key]);
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    var titleKey = root.getAttribute('data-title-key') || 'page.title';
    if (d[titleKey]) document.title = d[titleKey];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && d['meta.description']) metaDesc.setAttribute('content', d['meta.description']);

    try { localStorage.setItem('lang', lang); } catch (e) {}

    var ev;
    try { ev = new CustomEvent('langchange', { detail: { lang: lang } }); }
    catch (e) { ev = document.createEvent('Event'); ev.initEvent('langchange', false, false); }
    document.dispatchEvent(ev);
  }

  function init() {
    var saved = 'ar';
    try { saved = localStorage.getItem('lang') || 'ar'; } catch (e) {}
    if (LANGS.indexOf(saved) === -1) saved = 'ar';
    apply(saved);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        apply(btn.getAttribute('data-lang'));
      });
    });
  }

  window.I18N = { t: t, apply: apply, get lang() { return current; } };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
