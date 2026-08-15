/* ===========================================
   ShubhVivah — script.js
   Telugu (default) | English | Hindi
   =========================================== */

/* ===================================================
   TRANSLATIONS
   =================================================== */
const T = {

  /* ══════════════ TELUGU ══════════════ */
  te: {
    'brand.name':       'శుభవివాహ',

    /* Nav */
    'nav.home':         'హోమ్',
    'nav.about':        'మా గురించి',
    'nav.profiles':     'ప్రొఫైల్స్',
    'nav.radar':        '📍 GPS రాడార్',
    'nav.how':          'ఎలా పని చేస్తుంది',
    'nav.success':      'విజయ గాథలు',
    'nav.contact':      'సంప్రదించండి',
    'nav.login':        'లాగిన్',
    'nav.register':     'ఉచిత నమోదు',

    /* Radar */
    'radar.badge':          '📍 GPS సమీప శోధన',
    'radar.title1':         'లైవ్ GPS',
    'radar.title2':         'రాడార్ మ్యాచింగ్',
    'radar.subtitle':       'మీ గ్రామం, డిస్ట్రిక్ట్ లేదా పిన్ కోడ్ ఆధారంగా దగ్గర్లో ఉన్న వారిని రాడార్‌లో చూడండి',
    'radar.userGenderLabel':'నేను శోధిస్తున్నది:',
    'radar.rangeLabel':     'రాడార్ పరిధి (Distance):',
    'radar.matchesHeader':  'దగ్గర్లో ఉన్న జంటలు',
    'reg.village':          'గ్రామం / ఊరు / నగరం *',
    'reg.villagePh':        'ఉదా: బంజారా హిల్స్ / అమరావతి',
    'reg.district':         'జిల్లా (District) *',
    'reg.districtPh':       'ఉదా: హైదరాబాద్ / కృష్ణా',
    'reg.pincode':          'పిన్ కోడ్ (Pincode) *',
    'reg.gpsDetect':        'GPS పిన్ స్థానం',

    /* Hero */
    'hero.badge':           '✨ 50,000+ సంతోషకరమైన కుటుంబాల విశ్వాసం',
    'hero.t1':              'మీ జీవన',
    'hero.t2':              'ప్రయాణాన్ని',
    'hero.t3':              'ప్రారంభించండి',
    'hero.subtitle':        'భారతదేశంలో అత్యంత విశ్వసనీయ వివాహ సేవ — కులం, మతం, నగరాలకు అతీతంగా హృదయాలను కలుపుతుంది.',
    'hero.iam':             'నేను',
    'hero.bride':           'వధువు',
    'hero.groom':           'వరుడు',
    'hero.ageRange':        'వయసు పరిధి',
    'hero.religionLabel':   'మతం',
    'hero.allRel':          'అన్ని మతాలు',
    'hero.hindu':           'హిందూ',
    'hero.muslim':          'ముస్లిం',
    'hero.christian':       'క్రిస్టియన్',
    'hero.sikh':            'సిక్కు',
    'hero.jain':            'జైన్',
    'hero.buddhist':        'బౌద్ధ',
    'hero.searchBtn':       '🔍 సరిపడే వారిని వెతకండి',
    'hero.statMembers':     'సభ్యులు',
    'hero.statMarriages':   'వివాహాలు',
    'hero.statSatisfaction':'సంతృప్తి',
    'hero.statYears':       'సంవత్సరాల విశ్వాసం',

    /* About */
    'about.badge':      'మేము ఎవరు',
    'about.title1':     'శుభవివాహ',
    'about.title2':     'గురించి',
    'about.subtitle':   '25 సంవత్సరాలకు పైగా అందమైన, శాశ్వతమైన బంధాలను సృష్టించడంలో అంకితమై ఉన్నాం',
    'about.heading1':   'మేము పరిపూర్ణ',
    'about.heading2':   'జంటలను నమ్ముతాం',
    'about.p1':         'శుభవివాహ మ్యారేజ్ బ్యూరో 25 సంవత్సరాలకు పైగా భారతదేశ వ్యాప్తంగా కుటుంబాలను మరియు హృదయాలను ఏకం చేస్తోంది. వివాహం జీవితంలో అత్యంత పవిత్రమైన బంధమని మేము అర్థం చేసుకుంటాం.',
    'about.p2':         'మా అనుభవజ్ఞులైన మ్యాచ్‌మేకర్‌ల బృందం ప్రతి ప్రొఫైల్‌ను వ్యక్తిగతంగా ధృవీకరిస్తుంది మరియు మీ ప్రాధాన్యతలు, విలువలు ఆధారంగా పరిపూర్ణ భాగస్వామిని కనుగొనడానికి కృషి చేస్తుంది.',
    'about.f1':         '100% ధృవీకరించిన ప్రొఫైల్స్',
    'about.f2':         'పూర్తి గోప్యత',
    'about.f3':         'కుటుంబ భాగస్వామ్యం',
    'about.f4':         'పాన్ ఇండియా నెట్‌వర్క్',
    'about.f5':         'నకిలీ ప్రొఫైల్స్ లేవు',
    'about.f6':         '24/7 సహాయం',
    'about.btn':        'ఇప్పుడే చేరండి — ఉచితం!',
    'about.awardTitle': 'అవార్డు గెలుచుకున్న',
    'about.awardSub':   'ఉత్తమ మ్యారేజ్ బ్యూరో 2024',

    /* Features */
    'feat.badge':   'మాకు ఎందుకు ఎంచుకోవాలి',
    'feat.title1':  'మా',
    'feat.title2':  'ప్రీమియం సేవలు',
    'feat.subtitle':'మీ పరిపూర్ణ జీవిత భాగస్వామిని కనుగొనడానికి అవసరమైనదంతా',
    'feat.c1t': 'అధునాతన శోధన',      'feat.c1d': 'వయసు, మతం, కులం, వృత్తి, విద్య, స్థానం వంటి వాటి ద్వారా ప్రొఫైల్స్ వడపోయండి.',
    'feat.c2t': 'ధృవీకరించిన ప్రొఫైల్స్', 'feat.c2d': 'ప్రతి ప్రొఫైల్ ఆధార్, పాన్ మరియు డిగ్రీ సర్టిఫికెట్లతో ధృవీకరించబడింది. నకిలీ ప్రొఫైల్స్ జీరో.',
    'feat.c3t': '100% గోప్యత',        'feat.c3d': 'మీరు పరస్పరం కనెక్ట్ అయ్యే వరకు మీ వ్యక్తిగత సమాచారం దాచబడుతుంది.',
    'feat.c4t': 'వ్యక్తిగత మ్యాచ్‌మేకర్', 'feat.c4d': 'అంకితమైన నిపుణుడు మీ ప్రయాణం అంతటా వ్యక్తిగతంగా సహాయం చేస్తారు.',
    'feat.c5t': 'సులభమైన కమ్యూనికేషన్', 'feat.c5d': 'ఆసక్తి పంపండి, సురక్షితంగా చాట్ చేయండి మరియు కుటుంబాలతో కనెక్ట్ అవ్వండి.',
    'feat.c6t': 'సరసమైన ప్లాన్లు',   'feat.c6d': 'పూర్తిగా ఉచిత బేసిక్ ప్లాన్‌తో సహా వివిధ సబ్‌స్క్రిప్షన్ ప్లాన్లు.',
    'feat.c7t': 'స్మార్ట్ AI మ్యాచింగ్', 'feat.c7d': 'మా తెలివైన అల్గారిథమ్ జాతకం ఆధారంగా అత్యంత అనుకూలమైన ప్రొఫైల్స్ సూచిస్తుంది.',
    'feat.c8t': 'గృహ సందర్శనలు',     'feat.c8d': 'మా సలహాదారులు ప్రొఫైల్ ఎంపిక ప్రక్రియలో సహాయం చేయడానికి మీ ఇంటిని సందర్శించవచ్చు.',

    /* Profiles */
    'prof.badge':    'ప్రొఫైల్స్ చూడండి',
    'prof.title1':   'ఎంపిక చేయబడిన',
    'prof.title2':   'ప్రొఫైల్స్',
    'prof.subtitle': 'వేలాది ధృవీకరించిన ప్రొఫైల్స్ నుండి మీకు అనుకూలమైన జంటని కనుగొనండి',
    'prof.fAll':     'అన్ని ప్రొఫైల్స్',
    'prof.fBride':   'వధువులు',
    'prof.fGroom':   'వరులు',
    'prof.fHindu':   'హిందూ',
    'prof.fMuslim':  'ముస్లిం',
    'prof.fChristian':'క్రిస్టియన్',
    'prof.loadMore': 'అన్ని ప్రొఫైల్స్ చూడండి →',
    /* Card labels */
    'prof.brideLabel':  '👰 వధువు',
    'prof.groomLabel':  '🤵 వరుడు',
    'prof.verified':    '✅ ధృవీకరించిన',
    'prof.interest':    '💌 ఆసక్తి',
    'prof.view':        'చూడండి',
    'prof.years':       'సం.',
    /* Detail modal */
    'prof.brideProfile':  '👰 వధువు ప్రొఫైల్',
    'prof.groomProfile':  '🤵 వరుడు ప్రొఫైల్',
    'prof.ageLabel':      'వయసు',
    'prof.heightLabel':   'ఎత్తు',
    'prof.religionLabel': 'మతం',
    'prof.casteLabel':    'కులం',
    'prof.educationLabel':'విద్య',
    'prof.profLabel':     'వృత్తి',
    'prof.cityLabel':     'నగరం',
    'prof.incomeLabel':   'ఆదాయం',
    'prof.horoLabel':     'జాతకం',
    'prof.sendInterest':  '💌 ఆసక్తి పంపండి',
    'prof.viewContact':   'సంప్రదింపు చూడండి',

    /* How it Works */
    'how.badge':    'సరళమైన అడుగులు',
    'how.title1':   'ఎలా',
    'how.title2':   'పని చేస్తుంది',
    'how.subtitle': 'మీ ప్రియమైన జంటను కనుగొనడం కేవలం 4 సులభమైన అడుగులు మాత్రమే',
    'how.s1t': 'ప్రొఫైల్ సృష్టించండి',  'how.s1d': 'ఉచితంగా నమోదు చేయండి మరియు ఫోటోలు, విద్య, వృత్తి మరియు కుటుంబ వివరాలతో ప్రొఫైల్ సృష్టించండి.',
    'how.s2t': 'శోధన & బ్రౌజ్',         'how.s2d': 'అధునాతన ఫిల్టర్లు ఉపయోగించి వేలాది ధృవీకరించిన ప్రొఫైల్స్ నుండి మీ జంటని కనుగొనండి.',
    'how.s3t': 'ఆసక్తి పంపండి',         'how.s3d': 'నచ్చిన ప్రొఫైల్స్‌కి ఆసక్తి పంపండి. సురక్షితంగా చాట్ చేయండి మరియు కలవడానికి ముందు తెలుసుకోండి.',
    'how.s4t': 'వివాహం చేసుకోండి!',     'how.s4d': 'కుటుంబాలను కలవండి, తేదీ నిర్ణయించండి మరియు మీ జీవితంలో అత్యంత అందమైన రోజును వేడుక చేయండి!',

    /* Success */
    'succ.badge':    'నిజమైన కథలు',
    'succ.title1':   'విజయ',
    'succ.title2':   'గాథలు',
    'succ.subtitle': 'శుభవివాహ ద్వారా ప్రేమను కనుగొన్న వేలాది సంతోషకరమైన జంటలు',
    'succ.s1names': 'ప్రియా & రాజేష్',   'succ.s1loc': '📍 హైదరాబాద్ → విజయవాడ', 'succ.s1date': '💍 2024లో వివాహం',
    'succ.s1text':  '"శుభవివాహ ద్వారా మేము ఒకరినొకరు కనుగొన్నాం. ఇది మా జీవితాల్లో అత్యుత్తమ నిర్ణయం. బృందం చాలా సహాయకరంగా ఉంది!"',
    'succ.s2names': 'అనిత & కుమార్',     'succ.s2loc': '📍 చెన్నై → బెంగళూరు',   'succ.s2date': '💍 2023లో వివాహం',
    'succ.s2text':  '"నమోదు చేసిన 3 నెలల్లో మేము పరిపూర్ణ జంటని కనుగొన్నాం. వ్యక్తిగత మ్యాచ్‌మేకర్ అద్భుతమైనవారు!"',
    'succ.s3names': 'ఫాతిమా & అలీ',     'succ.s3loc': '📍 ముంబై → పూణే',         'succ.s3date': '💍 2024లో వివాహం',
    'succ.s3text':  '"అద్భుతమైన అనుభవం! పూర్తిగా సురక్షితమైనది. మా కుటుంబాలు చాలా సంతోషంగా ఉన్నాయి. ధన్యవాదాలు!"',

    /* Plans */
    'plan.badge':   'ధరలు',
    'plan.title1':  'మీ ప్లాన్',
    'plan.title2':  'ఎంచుకోండి',
    'plan.subtitle':'ప్రతి కుటుంబం అవసరాలకు సరసమైన ప్లాన్లు',
    'plan.free': 'ఉచిత', 'plan.premium': 'ప్రీమియం', 'plan.elite': 'ఎలైట్',
    'plan.popular':       '🌟 అత్యంత ప్రజాదరణ పొందింది',
    'plan.freePeriod':    '/నెల',
    'plan.premiumPeriod': '/3 నెలలు',
    'plan.elitePeriod':   '/6 నెలలు',
    'plan.freeBtn':    'ఉచితంగా ప్రారంభించండి',
    'plan.premiumBtn': 'ప్రీమియం పొందండి',
    'plan.eliteBtn':   'ఎలైట్ పొందండి',
    'plan.f1': '✅ ప్రొఫైల్ సృష్టించండి',      'plan.f2': '✅ రోజుకు 20 ప్రొఫైల్స్ చూడండి',
    'plan.f3': '✅ రోజుకు 5 ఆసక్తులు పంపండి', 'plan.f4': '✅ బేసిక్ శోధన ఫిల్టర్లు',
    'plan.f5': '❌ సంప్రదింపు వివరాలు',        'plan.f6': '❌ చాట్ యాక్సెస్',
    'plan.f7': '❌ ప్రాధాన్యత లిస్టింగ్',
    'plan.p1': '✅ ఉచితంలో ఉన్నవన్నీ',         'plan.p2': '✅ అపరిమిత ప్రొఫైల్ వీక్షణలు',
    'plan.p3': '✅ సంప్రదింపు వివరాలు అన్‌లాక్','plan.p4': '✅ అపరిమిత మెసేజింగ్',
    'plan.p5': '✅ అధునాతన శోధన ఫిల్టర్లు',    'plan.p6': '✅ ప్రాధాన్యత ప్రొఫైల్ లిస్టింగ్',
    'plan.p7': '❌ వ్యక్తిగత మ్యాచ్‌మేకర్',
    'plan.e1': '✅ ప్రీమియంలో ఉన్నవన్నీ',       'plan.e2': '✅ వ్యక్తిగత మ్యాచ్‌మేకర్',
    'plan.e3': '✅ గృహ సందర్శన సలహా',          'plan.e4': '✅ ప్రొఫైల్ ధృవీకరణ బ్యాడ్జ్',
    'plan.e5': '✅ ఫీచర్డ్ ప్రొఫైల్ స్పాట్',   'plan.e6': '✅ జాతక మిళాపం',
    'plan.e7': '✅ 24/7 ప్రాధాన్యత సహాయం',

    /* Contact */
    'cont.badge':      'సంప్రదించండి',
    'cont.title1':     'మాతో',
    'cont.title2':     'మాట్లాడండి',
    'cont.subtitle':   'మీ పరిపూర్ణ జంటని కనుగొనడంలో సహాయపడటానికి మేము ఇక్కడ ఉన్నాం',
    'cont.addrTitle':  'కార్యాలయ చిరునామా',
    'cont.addrVal':    '123, MG రోడ్, బంజారా హిల్స్,<br>హైదరాబాద్ – 500034, తెలంగాణ',
    'cont.phoneTitle': 'ఫోన్ నంబర్లు',
    'cont.emailTitle': 'ఇమెయిల్ చిరునామా',
    'cont.hoursTitle': 'పని వేళలు',
    'cont.hoursVal':   'సోమ – శని: ఉ.9 – సా.7<br>ఆదివారం: ఉ.10 – మ.4',
    'cont.formTitle':  'మాకు సందేశం పంపండి',
    'cont.nameLabel':  'పూర్తి పేరు *',    'cont.namePh':    'మీ పూర్తి పేరు',
    'cont.phoneLabel': 'ఫోన్ నంబర్ *',
    'cont.emailLabel': 'ఇమెయిల్ చిరునామా *',
    'cont.subjectLabel':'విషయం',
    'cont.msgLabel':   'సందేశం *',        'cont.msgPh':     'మేము మీకు ఎలా సహాయపడగలమో చెప్పండి...',
    'cont.sub1': 'సాధారణ విచారణ', 'cont.sub2': 'ప్రొఫైల్ నమోదు',
    'cont.sub3': 'సబ్‌స్క్రిప్షన్ ప్లాన్లు', 'cont.sub4': 'మ్యాచ్‌మేకింగ్ సేవలు',
    'cont.sub5': 'సాంకేతిక సహాయం',
    'cont.submitBtn':  'సందేశం పంపండి 📨',

    /* Footer */
    'foot.brand':       '25 సంవత్సరాలకు పైగా పరిపూర్ణ జంటలను కనుగొనడంలో కుటుంబాలకు సహాయపడే భారతదేశంలో అత్యంత విశ్వసనీయ వివాహ సంస్థ.',
    'foot.quick':       'త్వరిత లింకులు',
    'foot.pricing':     'ధరలు',
    'foot.communities': 'సమాజాలు',
    'foot.support':     'మద్దతు',
    'foot.c1': 'హిందూ వివాహం', 'foot.c2': 'ముస్లిం వివాహం',
    'foot.c3': 'క్రిస్టియన్ వివాహం', 'foot.c4': 'సిక్కు వివాహం',
    'foot.c5': 'జైన్ వివాహం', 'foot.c6': 'అంతర్జాతి వివాహం',
    'foot.s1': 'గోప్యతా విధానం', 'foot.s2': 'నిబంధనలు & షరతులు',
    'foot.s3': 'సాధారణ ప్రశ్నలు', 'foot.s4': 'సహాయ కేంద్రం',
    'foot.s5': 'ప్రొఫైల్ రిపోర్ట్', 'foot.s6': 'భద్రతా చిట్కాలు',
    'foot.copyright': '© 2024 శుభవివాహ మ్యారేజ్ బ్యూరో. అన్ని హక్కులు రక్షించబడ్డాయి. ❤️తో భారతదేశంలో తయారు చేయబడింది.',

    /* Register Modal */
    'reg.title':       'మీ ప్రొఫైల్ సృష్టించండి',
    'reg.subtitle':    'వేలాది కుటుంబాలలో చేరండి. ఉచిత నమోదు!',
    'reg.firstName':   'మొదటి పేరు *',      'reg.firstNamePh': 'మొదటి పేరు',
    'reg.lastName':    'చివరి పేరు *',       'reg.lastNamePh':  'చివరి పేరు',
    'reg.profileFor':  'ప్రొఫైల్ ఎవరికి *',
    'reg.select':      'ఎంచుకోండి',
    'reg.myself':      'నాకు',  'reg.son': 'కుమారుడు', 'reg.daughter': 'కుమార్తె',
    'reg.brother':     'అన్న/తమ్ముడు', 'reg.sister': 'అక్క/చెల్లి',
    'reg.gender':      'లింగం *',
    'reg.male':        'పురుషుడు', 'reg.female': 'స్త్రీ',
    'reg.dob':         'పుట్టిన తేదీ *',
    'reg.religion':    'మతం *',
    'reg.phone':       'ఫోన్ నంబర్ *',
    'reg.email':       'ఇమెయిల్ చిరునామా *',
    'reg.password':    'పాస్‌వర్డ్ సృష్టించండి *', 'reg.passwordPh': 'కనీసం 8 అక్షరాలు',
    'reg.agreeText':   'నేను',
    'reg.terms':       'నిబంధనలు & షరతులు',
    'reg.and':         'మరియు',
    'reg.privacy':     'గోప్యతా విధానానికి',
    'reg.agree2':      'అంగీకరిస్తున్నాను',
    'reg.btn':         'ఉచిత ప్రొఫైల్ సృష్టించండి 💍',
    'reg.switchText':  'ఇప్పటికే ఖాతా ఉందా?',
    'reg.switchLink':  'ఇక్కడ లాగిన్ చేయండి',

    /* Login Modal */
    'log.title':       'స్వాగతం!',
    'log.subtitle':    'మీ ప్రయాణాన్ని కొనసాగించడానికి లాగిన్ చేయండి',
    'log.email':       'ఇమెయిల్ / ఫోన్ *', 'log.emailPh': 'ఇమెయిల్ లేదా ఫోన్ నంబర్',
    'log.password':    'పాస్‌వర్డ్ *',        'log.passwordPh': 'మీ పాస్‌వర్డ్ నమోదు చేయండి',
    'log.remember':    'నన్ను గుర్తుంచుకో',
    'log.forgot':      'పాస్‌వర్డ్ మర్చిపోయారా?',
    'log.btn':         'లాగిన్ 🔑',
    'log.switchText':  'కొత్తవారా?',
    'log.switchLink':  'ఉచిత ప్రొఫైల్ సృష్టించండి',

    /* Payment Modal */
    'pay.title':    'ప్లాన్ అప్‌గ్రేడ్ చేయండి',
    'pay.subtitle': 'అపరిమిత సేవలు పొందండి మరియు మీ జంటని వేగంగా కనుగొనండి!',
    'pay.callText': '💬 ప్లాన్ అప్‌గ్రేడ్ కోసం మమ్మల్ని సంప్రదించండి:',
    'pay.callBtn':  '📞 కాల్ చేయండి: +91 98765 43210',
    'pay.waBtn':    '💬 WhatsApp చేయండి',

    /* Toast */
    'toast.interest':  (n) => `💌 ${n}కి ఆసక్తి పంపబడింది!`,
    'toast.register':  (n) => `🎉 ${n}కి స్వాగతం! ప్రొఫైల్ సృష్టించబడింది!`,
    'toast.login':     () => `✅ లాగిన్ విజయవంతమైంది! స్వాగతం!`,
    'toast.contact':   (n) => `📨 సందేశం పంపబడింది, ${n}! మేము త్వరలో మీకు సంప్రదిస్తాం.`,
    'toast.search':    (t) => `🔍 ${t} ప్రొఫైల్స్ చూపిస్తున్నాం!`,
    'toast.register2': () => `📋 అన్ని ప్రొఫైల్స్ చూడటానికి నమోదు చేయండి!`,
  },

  /* ══════════════ ENGLISH ══════════════ */
  en: {
    'brand.name':       'ShubhVivah',
    'nav.home':         'Home',
    'nav.about':        'About',
    'nav.profiles':     'Profiles',
    'nav.radar':        '📍 GPS Radar',
    'nav.how':          'How It Works',
    'nav.success':      'Success Stories',
    'nav.contact':      'Contact',
    'nav.login':        'Login',
    'nav.register':     'Register Free',
    'radar.badge':          '📍 GPS Nearby Search',
    'radar.title1':         'Live GPS',
    'radar.title2':         'Radar Matching',
    'radar.subtitle':       'Discover nearby compatible matches based on your Village, District or Pincode',
    'radar.userGenderLabel':'Looking for:',
    'radar.rangeLabel':     'Radar Range:',
    'radar.matchesHeader':  'Nearby Matches',
    'reg.village':          'Village / Town / City *',
    'reg.villagePh':        'e.g. Banjara Hills / Amaravati',
    'reg.district':         'District *',
    'reg.districtPh':       'e.g. Hyderabad / Krishna',
    'reg.pincode':          'Pincode *',
    'reg.gpsDetect':        'GPS Pin Location',
    'hero.badge':           '✨ Trusted by 50,000+ Happy Families',
    'hero.t1':              'Start Your',
    'hero.t2':              'Forever',
    'hero.t3':              'Journey',
    'hero.subtitle':        "India's most trusted matrimony service — connecting hearts across communities, castes, and cities.",
    'hero.iam':             'I am a',
    'hero.bride':           'Bride',
    'hero.groom':           'Groom',
    'hero.ageRange':        'Age Range',
    'hero.religionLabel':   'Religion',
    'hero.allRel':          'All Religions',
    'hero.hindu':           'Hindu',
    'hero.muslim':          'Muslim',
    'hero.christian':       'Christian',
    'hero.sikh':            'Sikh',
    'hero.jain':            'Jain',
    'hero.buddhist':        'Buddhist',
    'hero.searchBtn':       '🔍 Find Matches',
    'hero.statMembers':     'Members',
    'hero.statMarriages':   'Marriages',
    'hero.statSatisfaction':'Satisfaction',
    'hero.statYears':       'Years of Trust',
    'about.badge':      'Who We Are',
    'about.title1':     'About',
    'about.title2':     'ShubhVivah',
    'about.subtitle':   'Dedicated to creating beautiful, lasting bonds for over 25 years',
    'about.heading1':   'We Believe in',
    'about.heading2':   'Perfect Matches',
    'about.p1':         'ShubhVivah Marriage Bureau has been uniting families and hearts across India for over 25 years. We understand that marriage is the most sacred bond in life.',
    'about.p2':         'Our dedicated team of experienced matchmakers personally verifies each profile and works tirelessly to find the most compatible partners based on your preferences and values.',
    'about.f1': '100% Verified Profiles', 'about.f2': 'Complete Privacy',
    'about.f3': 'Family Involvement',     'about.f4': 'Pan India Network',
    'about.f5': 'No Fake Profiles',       'about.f6': '24/7 Support',
    'about.btn':        'Join Now — It\'s Free!',
    'about.awardTitle': 'Award Winning',
    'about.awardSub':   'Best Marriage Bureau 2024',
    'feat.badge':   'Why Choose Us',
    'feat.title1':  'Our',
    'feat.title2':  'Premium Features',
    'feat.subtitle':'Everything you need to find your perfect life partner',
    'feat.c1t': 'Advanced Search',       'feat.c1d': 'Filter profiles by age, religion, caste, profession, education, and location.',
    'feat.c2t': 'Verified Profiles',     'feat.c2d': 'Every profile is manually verified with Aadhar, PAN, and degree certificates. Zero fake profiles.',
    'feat.c3t': '100% Privacy',          'feat.c3d': 'Your personal contact details are hidden until you mutually connect.',
    'feat.c4t': 'Personal Matchmaker',   'feat.c4d': 'A dedicated expert assists you personally throughout your journey.',
    'feat.c5t': 'Easy Communication',    'feat.c5d': 'Send interest, chat securely, and connect with families through our safe system.',
    'feat.c6t': 'Affordable Plans',      'feat.c6d': 'Multiple plans including a completely free basic plan at very affordable prices.',
    'feat.c7t': 'Smart AI Matching',     'feat.c7d': 'Our algorithm suggests the most compatible profiles based on your preferences and horoscope.',
    'feat.c8t': 'Home Visits',           'feat.c8d': 'Our counselors can visit your home to assist in the profile selection process.',
    'prof.badge': 'Browse Profiles', 'prof.title1': 'Featured', 'prof.title2': 'Profiles',
    'prof.subtitle': 'Find your compatible match from thousands of verified profiles',
    'prof.fAll': 'All Profiles', 'prof.fBride': 'Brides', 'prof.fGroom': 'Grooms',
    'prof.fHindu': 'Hindu', 'prof.fMuslim': 'Muslim', 'prof.fChristian': 'Christian',
    'prof.loadMore': 'View All Profiles →',
    'prof.brideLabel': '👰 Bride', 'prof.groomLabel': '🤵 Groom',
    'prof.verified': '✅ Verified', 'prof.interest': '💌 Interest', 'prof.view': 'View',
    'prof.years': 'yrs',
    'prof.brideProfile': '👰 Bride Profile', 'prof.groomProfile': '🤵 Groom Profile',
    'prof.ageLabel': 'Age', 'prof.heightLabel': 'Height', 'prof.religionLabel': 'Religion',
    'prof.casteLabel': 'Caste', 'prof.educationLabel': 'Education', 'prof.profLabel': 'Profession',
    'prof.cityLabel': 'City', 'prof.incomeLabel': 'Income', 'prof.horoLabel': 'Horoscope',
    'prof.sendInterest': '💌 Send Interest', 'prof.viewContact': 'View Contact',
    'how.badge': 'Simple Steps', 'how.title1': 'How It', 'how.title2': 'Works',
    'how.subtitle': 'Finding your soulmate is just 4 easy steps away',
    'how.s1t': 'Create Profile',  'how.s1d': 'Register for free and create your detailed profile with photos, education, profession and family details.',
    'how.s2t': 'Search & Browse','how.s2d': 'Use advanced filters to search thousands of verified profiles and find your most compatible matches.',
    'how.s3t': 'Send Interest',   'how.s3d': 'Send interest to profiles you like. Chat securely and get to know each other before meeting.',
    'how.s4t': 'Get Married!',    'how.s4d': 'Meet the families, fix the date and celebrate the most beautiful day of your life!',
    'succ.badge': 'Real Stories', 'succ.title1': 'Success', 'succ.title2': 'Stories',
    'succ.subtitle': 'Thousands of happy couples who found love through ShubhVivah',
    'succ.s1names': 'Priya & Rajesh', 'succ.s1loc': '📍 Hyderabad → Vijayawada', 'succ.s1date': '💍 Married 2024',
    'succ.s1text': '"We found each other through ShubhVivah and it was the best decision of our lives. The team was so helpful throughout the process!"',
    'succ.s2names': 'Anitha & Kumar', 'succ.s2loc': '📍 Chennai → Bangalore', 'succ.s2date': '💍 Married 2023',
    'succ.s2text': '"Within 3 months of registering, we found our perfect match. The personal matchmaker was incredible!"',
    'succ.s3names': 'Fatima & Ali', 'succ.s3loc': '📍 Mumbai → Pune', 'succ.s3date': '💍 Married 2024',
    'succ.s3text': '"Amazing experience! Completely safe and trustworthy. Our families are so happy. Thank you ShubhVivah!"',
    'plan.badge': 'Pricing', 'plan.title1': 'Choose Your', 'plan.title2': 'Plan',
    'plan.subtitle': 'Affordable plans for every family\'s needs',
    'plan.free': 'Free', 'plan.premium': 'Premium', 'plan.elite': 'Elite',
    'plan.popular': '🌟 Most Popular',
    'plan.freePeriod': '/month', 'plan.premiumPeriod': '/3 months', 'plan.elitePeriod': '/6 months',
    'plan.freeBtn': 'Get Started Free', 'plan.premiumBtn': 'Get Premium', 'plan.eliteBtn': 'Get Elite',
    'plan.f1': '✅ Create Profile',         'plan.f2': '✅ Browse 20 Profiles/day',
    'plan.f3': '✅ Send 5 Interests/day',   'plan.f4': '✅ Basic Search Filters',
    'plan.f5': '❌ Contact Details',        'plan.f6': '❌ Chat Access',
    'plan.f7': '❌ Priority Listing',
    'plan.p1': '✅ Everything in Free',     'plan.p2': '✅ Unlimited Profile Views',
    'plan.p3': '✅ Contact Details Unlocked','plan.p4': '✅ Unlimited Messaging',
    'plan.p5': '✅ Advanced Search Filters','plan.p6': '✅ Priority Profile Listing',
    'plan.p7': '❌ Personal Matchmaker',
    'plan.e1': '✅ Everything in Premium',  'plan.e2': '✅ Personal Matchmaker',
    'plan.e3': '✅ Home Visit Consultation','plan.e4': '✅ Profile Verification Badge',
    'plan.e5': '✅ Featured Profile Spot',  'plan.e6': '✅ Horoscope Matching',
    'plan.e7': '✅ 24/7 Priority Support',
    'cont.badge': 'Get In Touch', 'cont.title1': 'Contact', 'cont.title2': 'Us',
    'cont.subtitle': 'We\'re here to help you find your perfect match',
    'cont.addrTitle': 'Office Address', 'cont.addrVal': '123, MG Road, Banjara Hills,<br>Hyderabad – 500034, Telangana',
    'cont.phoneTitle': 'Phone Numbers', 'cont.emailTitle': 'Email Address',
    'cont.hoursTitle': 'Working Hours', 'cont.hoursVal': 'Mon – Sat: 9 AM – 7 PM<br>Sunday: 10 AM – 4 PM',
    'cont.formTitle': 'Send Us a Message',
    'cont.nameLabel': 'Full Name *', 'cont.namePh': 'Your full name',
    'cont.phoneLabel': 'Phone Number *', 'cont.emailLabel': 'Email Address *',
    'cont.subjectLabel': 'Subject', 'cont.msgLabel': 'Message *',
    'cont.msgPh': 'Tell us how we can help you...',
    'cont.sub1': 'General Inquiry', 'cont.sub2': 'Profile Registration',
    'cont.sub3': 'Subscription Plans', 'cont.sub4': 'Matchmaking Services',
    'cont.sub5': 'Technical Support', 'cont.submitBtn': 'Send Message 📨',
    'foot.brand': 'India\'s most trusted marriage bureau helping families find perfect matches for over 25 years.',
    'foot.quick': 'Quick Links', 'foot.pricing': 'Pricing',
    'foot.communities': 'Communities', 'foot.support': 'Support',
    'foot.c1': 'Hindu Matrimony', 'foot.c2': 'Muslim Matrimony',
    'foot.c3': 'Christian Matrimony', 'foot.c4': 'Sikh Matrimony',
    'foot.c5': 'Jain Matrimony', 'foot.c6': 'Inter-caste Matrimony',
    'foot.s1': 'Privacy Policy', 'foot.s2': 'Terms & Conditions',
    'foot.s3': 'FAQ', 'foot.s4': 'Help Center',
    'foot.s5': 'Report Profile', 'foot.s6': 'Safety Tips',
    'foot.copyright': '© 2024 ShubhVivah Marriage Bureau. All Rights Reserved. Made with ❤️ in India.',
    'reg.title': 'Create Your Profile', 'reg.subtitle': 'Join thousands of families. Free registration!',
    'reg.firstName': 'First Name *', 'reg.firstNamePh': 'First Name',
    'reg.lastName': 'Last Name *', 'reg.lastNamePh': 'Last Name',
    'reg.profileFor': 'Profile For *', 'reg.select': 'Select',
    'reg.myself': 'Myself', 'reg.son': 'Son', 'reg.daughter': 'Daughter',
    'reg.brother': 'Brother', 'reg.sister': 'Sister',
    'reg.gender': 'Gender *', 'reg.male': 'Male', 'reg.female': 'Female',
    'reg.dob': 'Date of Birth *', 'reg.religion': 'Religion *',
    'reg.phone': 'Phone Number *', 'reg.email': 'Email Address *',
    'reg.password': 'Create Password *', 'reg.passwordPh': 'Min 8 characters',
    'reg.agreeText': 'I agree to the', 'reg.terms': 'Terms & Conditions',
    'reg.and': 'and', 'reg.privacy': 'Privacy Policy', 'reg.agree2': '',
    'reg.btn': 'Create Free Profile 💍',
    'reg.switchText': 'Already have an account?', 'reg.switchLink': 'Login here',
    'log.title': 'Welcome Back!', 'log.subtitle': 'Login to continue your journey',
    'log.email': 'Email / Phone *', 'log.emailPh': 'Email or phone number',
    'log.password': 'Password *', 'log.passwordPh': 'Enter your password',
    'log.remember': 'Remember me', 'log.forgot': 'Forgot Password?',
    'log.btn': 'Login 🔑', 'log.switchText': 'New here?', 'log.switchLink': 'Create free profile',
    'pay.title': 'Upgrade Your Plan', 'pay.subtitle': 'Unlock unlimited features and find your match faster!',
    'pay.callText': '💬 Please contact us to upgrade your plan:',
    'pay.callBtn': '📞 Call: +91 98765 43210', 'pay.waBtn': '💬 WhatsApp Us',
    'toast.interest':  (n) => `💌 Interest sent to ${n}! Login to connect.`,
    'toast.register':  (n) => `🎉 Welcome ${n}! Profile created successfully!`,
    'toast.login':     () => `✅ Login successful! Welcome back!`,
    'toast.contact':   (n) => `📨 Message sent, ${n}! We'll contact you soon.`,
    'toast.search':    (t) => `🔍 Showing all ${t} profiles!`,
    'toast.register2': () => `📋 Please register to view all profiles!`,
  },

  /* ══════════════ HINDI ══════════════ */
  hi: {
    'brand.name':       'शुभविवाह',
    'nav.home':         'होम',
    'nav.about':        'हमारे बारे में',
    'nav.profiles':     'प्रोफाइल',
    'nav.radar':        '📍 GPS राडार',
    'nav.how':          'कैसे काम करता है',
    'nav.success':      'सफलता की कहानियां',
    'nav.contact':      'संपर्क करें',
    'nav.login':        'लॉगिन',
    'nav.register':     'मुफ्त पंजीकरण',
    'radar.badge':          '📍 GPS निकटतम खोज',
    'radar.title1':         'लाइव GPS',
    'radar.title2':         'राडार मैचिंग',
    'radar.subtitle':       'अपने गांव, जिले या पिन कोड के आधार पर पास के प्रोफाइल देखें',
    'radar.userGenderLabel':'खोज रहे हैं:',
    'radar.rangeLabel':     'राडार सीमा:',
    'radar.matchesHeader':  'पास के मैच',
    'reg.village':          'गांव / कस्बा / शहर *',
    'reg.villagePh':        'उदा: बंजारा हिल्स / अमरावती',
    'reg.district':         'जिला *',
    'reg.districtPh':       'उदा: हैदराबाद / कृष्णा',
    'reg.pincode':          'पिन कोड *',
    'reg.gpsDetect':        'GPS पिन स्थान',
    'hero.badge':           '✨ 50,000+ खुशहाल परिवारों का विश्वास',
    'hero.t1':              'अपनी जीवन',
    'hero.t2':              'यात्रा',
    'hero.t3':              'शुरू करें',
    'hero.subtitle':        'भारत का सबसे भरोसेमंद मैट्रिमोनी — समाज, जाति और शहरों से परे दिलों को जोड़ता है।',
    'hero.iam':             'मैं हूँ',
    'hero.bride':           'दुल्हन',
    'hero.groom':           'दूल्हा',
    'hero.ageRange':        'आयु सीमा',
    'hero.religionLabel':   'धर्म',
    'hero.allRel':          'सभी धर्म',
    'hero.hindu':           'हिंदू',
    'hero.muslim':          'मुस्लिम',
    'hero.christian':       'ईसाई',
    'hero.sikh':            'सिख',
    'hero.jain':            'जैन',
    'hero.buddhist':        'बौद्ध',
    'hero.searchBtn':       '🔍 मिलान खोजें',
    'hero.statMembers':     'सदस्य',
    'hero.statMarriages':   'विवाह',
    'hero.statSatisfaction':'संतुष्टि',
    'hero.statYears':       'साल का विश्वास',
    'about.badge':      'हम कौन हैं',
    'about.title1':     'शुभविवाह',
    'about.title2':     'के बारे में',
    'about.subtitle':   '25 से अधिक वर्षों से सुंदर, स्थायी बंधन बनाने के लिए समर्पित',
    'about.heading1':   'हम विश्वास करते हैं',
    'about.heading2':   'परफेक्ट मैच में',
    'about.p1':         'शुभविवाह मैरेज ब्यूरो 25 से अधिक वर्षों से पूरे भारत में परिवारों और दिलों को एक साथ ला रहा है। हम समझते हैं कि विवाह जीवन का सबसे पवित्र बंधन है।',
    'about.p2':         'हमारे अनुभवी मैचमेकर्स की टीम हर प्रोफाइल को व्यक्तिगत रूप से सत्यापित करती है और आपकी प्राथमिकताओं के आधार पर सबसे उपयुक्त साथी खोजने के लिए काम करती है।',
    'about.f1': '100% सत्यापित प्रोफाइल', 'about.f2': 'पूर्ण गोपनीयता',
    'about.f3': 'परिवार की भागीदारी',     'about.f4': 'पूरे भारत में नेटवर्क',
    'about.f5': 'कोई नकली प्रोफाइल नहीं', 'about.f6': '24/7 सहायता',
    'about.btn':        'अभी जुड़ें — मुफ्त!',
    'about.awardTitle': 'पुरस्कार विजेता',
    'about.awardSub':   'सर्वश्रेष्ठ मैरेज ब्यूरो 2024',
    'feat.badge':   'हमें क्यों चुनें',
    'feat.title1':  'हमारी',
    'feat.title2':  'प्रीमियम सेवाएं',
    'feat.subtitle':'अपना परफेक्ट जीवन साथी खोजने के लिए सब कुछ',
    'feat.c1t': 'उन्नत खोज',         'feat.c1d': 'आयु, धर्म, जाति, पेशे, शिक्षा, स्थान के आधार पर प्रोफाइल फ़िल्टर करें।',
    'feat.c2t': 'सत्यापित प्रोफाइल', 'feat.c2d': 'हर प्रोफाइल आधार, पैन और डिग्री सर्टिफिकेट से सत्यापित है। शून्य नकली प्रोफाइल।',
    'feat.c3t': '100% गोपनीयता',     'feat.c3d': 'आपसी संपर्क तक आपकी व्यक्तिगत जानकारी छिपी रहती है।',
    'feat.c4t': 'व्यक्तिगत मैचमेकर', 'feat.c4d': 'समर्पित विशेषज्ञ पूरी यात्रा में आपकी व्यक्तिगत रूप से मदद करते हैं।',
    'feat.c5t': 'आसान संचार',        'feat.c5d': 'रुचि भेजें, सुरक्षित रूप से चैट करें और परिवारों से जुड़ें।',
    'feat.c6t': 'किफायती योजनाएं',   'feat.c6d': 'पूरी तरह से मुफ्त बेसिक प्लान सहित विभिन्न सब्सक्रिप्शन प्लान।',
    'feat.c7t': 'स्मार्ट AI मिलान',  'feat.c7d': 'हमारा एल्गोरिदम कुंडली के आधार पर सबसे अनुकूल प्रोफाइल सुझाता है।',
    'feat.c8t': 'घर पर जाना',        'feat.c8d': 'हमारे सलाहकार प्रोफाइल चुनने में मदद के लिए आपके घर आ सकते हैं।',
    'prof.badge': 'प्रोफाइल देखें', 'prof.title1': 'चुनिंदा', 'prof.title2': 'प्रोफाइल',
    'prof.subtitle': 'हजारों सत्यापित प्रोफाइल में से अपना उचित साथी खोजें',
    'prof.fAll': 'सभी प्रोफाइल', 'prof.fBride': 'दुल्हनें', 'prof.fGroom': 'दूल्हे',
    'prof.fHindu': 'हिंदू', 'prof.fMuslim': 'मुस्लिम', 'prof.fChristian': 'ईसाई',
    'prof.loadMore': 'सभी प्रोफाइल देखें →',
    'prof.brideLabel': '👰 दुल्हन', 'prof.groomLabel': '🤵 दूल्हा',
    'prof.verified': '✅ सत्यापित', 'prof.interest': '💌 रुचि', 'prof.view': 'देखें',
    'prof.years': 'वर्ष',
    'prof.brideProfile': '👰 दुल्हन प्रोफाइल', 'prof.groomProfile': '🤵 दूल्हा प्रोफाइल',
    'prof.ageLabel': 'आयु', 'prof.heightLabel': 'ऊंचाई', 'prof.religionLabel': 'धर्म',
    'prof.casteLabel': 'जाति', 'prof.educationLabel': 'शिक्षा', 'prof.profLabel': 'पेशा',
    'prof.cityLabel': 'शहर', 'prof.incomeLabel': 'आय', 'prof.horoLabel': 'कुंडली',
    'prof.sendInterest': '💌 रुचि भेजें', 'prof.viewContact': 'संपर्क देखें',
    'how.badge': 'सरल कदम', 'how.title1': 'कैसे', 'how.title2': 'काम करता है',
    'how.subtitle': 'अपना सपनों का साथी खोजना सिर्फ 4 आसान कदम दूर है',
    'how.s1t': 'प्रोफाइल बनाएं',    'how.s1d': 'मुफ्त पंजीकरण करें और फोटो, शिक्षा, पेशे और पारिवारिक विवरण के साथ विस्तृत प्रोफाइल बनाएं।',
    'how.s2t': 'खोजें और ब्राउज़ करें','how.s2d': 'उन्नत फ़िल्टर का उपयोग करके हजारों सत्यापित प्रोफाइल में से अपना साथी खोजें।',
    'how.s3t': 'रुचि भेजें',         'how.s3d': 'पसंद की प्रोफाइल को रुचि भेजें। सुरक्षित रूप से चैट करें और मिलने से पहले जानें।',
    'how.s4t': 'विवाह करें!',        'how.s4d': 'परिवारों से मिलें, तारीख तय करें और अपने जीवन के सबसे खूबसूरत दिन का जश्न मनाएं!',
    'succ.badge': 'असली कहानियां', 'succ.title1': 'सफलता की', 'succ.title2': 'कहानियां',
    'succ.subtitle': 'हजारों खुशहाल जोड़े जिन्होंने शुभविवाह के माध्यम से प्यार पाया',
    'succ.s1names': 'प्रिया & राजेश', 'succ.s1loc': '📍 हैदराबाद → विजयवाड़ा', 'succ.s1date': '💍 2024 में विवाह',
    'succ.s1text': '"शुभविवाह के माध्यम से हमने एक-दूसरे को पाया। यह हमारे जीवन का सबसे अच्छा निर्णय था!"',
    'succ.s2names': 'अनिता & कुमार', 'succ.s2loc': '📍 चेन्नई → बेंगलुरू', 'succ.s2date': '💍 2023 में विवाह',
    'succ.s2text': '"पंजीकरण के 3 महीने में हमें परफेक्ट मैच मिला। व्यक्तिगत मैचमेकर अद्भुत थे!"',
    'succ.s3names': 'फातिमा & अली', 'succ.s3loc': '📍 मुंबई → पुणे', 'succ.s3date': '💍 2024 में विवाह',
    'succ.s3text': '"अद्भुत अनुभव! पूरी तरह से सुरक्षित और भरोसेमंद। हमारे परिवार बहुत खुश हैं!"',
    'plan.badge': 'मूल्य निर्धारण', 'plan.title1': 'अपनी', 'plan.title2': 'योजना चुनें',
    'plan.subtitle': 'हर परिवार की जरूरतों के लिए किफायती योजनाएं',
    'plan.free': 'मुफ्त', 'plan.premium': 'प्रीमियम', 'plan.elite': 'एलीट',
    'plan.popular': '🌟 सबसे लोकप्रिय',
    'plan.freePeriod': '/माह', 'plan.premiumPeriod': '/3 माह', 'plan.elitePeriod': '/6 माह',
    'plan.freeBtn': 'मुफ्त शुरू करें', 'plan.premiumBtn': 'प्रीमियम लें', 'plan.eliteBtn': 'एलीट लें',
    'plan.f1': '✅ प्रोफाइल बनाएं',         'plan.f2': '✅ रोज 20 प्रोफाइल देखें',
    'plan.f3': '✅ रोज 5 रुचियां भेजें',   'plan.f4': '✅ बेसिक खोज फ़िल्टर',
    'plan.f5': '❌ संपर्क विवरण',           'plan.f6': '❌ चैट एक्सेस',
    'plan.f7': '❌ प्राथमिकता लिस्टिंग',
    'plan.p1': '✅ मुफ्त का सब कुछ',       'plan.p2': '✅ असीमित प्रोफाइल देखना',
    'plan.p3': '✅ संपर्क विवरण अनलॉक',    'plan.p4': '✅ असीमित मैसेजिंग',
    'plan.p5': '✅ उन्नत खोज फ़िल्टर',     'plan.p6': '✅ प्राथमिकता प्रोफाइल लिस्टिंग',
    'plan.p7': '❌ व्यक्तिगत मैचमेकर',
    'plan.e1': '✅ प्रीमियम का सब कुछ',    'plan.e2': '✅ व्यक्तिगत मैचमेकर',
    'plan.e3': '✅ घर जाकर परामर्श',       'plan.e4': '✅ प्रोफाइल सत्यापन बैज',
    'plan.e5': '✅ फीचर्ड प्रोफाइल स्पॉट', 'plan.e6': '✅ कुंडली मिलान',
    'plan.e7': '✅ 24/7 प्राथमिकता सहायता',
    'cont.badge': 'संपर्क करें', 'cont.title1': 'हमसे', 'cont.title2': 'बात करें',
    'cont.subtitle': 'हम आपके परफेक्ट साथी खोजने में मदद के लिए यहां हैं',
    'cont.addrTitle': 'कार्यालय पता', 'cont.addrVal': '123, MG रोड, बंजारा हिल्स,<br>हैदराबाद – 500034, तेलंगाना',
    'cont.phoneTitle': 'फोन नंबर', 'cont.emailTitle': 'ईमेल पता',
    'cont.hoursTitle': 'काम के घंटे', 'cont.hoursVal': 'सोम – शनि: सुबह 9 – शाम 7<br>रविवार: सुबह 10 – दोपहर 4',
    'cont.formTitle': 'हमें संदेश भेजें',
    'cont.nameLabel': 'पूरा नाम *', 'cont.namePh': 'आपका पूरा नाम',
    'cont.phoneLabel': 'फोन नंबर *', 'cont.emailLabel': 'ईमेल पता *',
    'cont.subjectLabel': 'विषय', 'cont.msgLabel': 'संदेश *',
    'cont.msgPh': 'बताएं हम आपकी कैसे मदद कर सकते हैं...',
    'cont.sub1': 'सामान्य पूछताछ', 'cont.sub2': 'प्रोफाइल पंजीकरण',
    'cont.sub3': 'सब्सक्रिप्शन योजनाएं', 'cont.sub4': 'मैचमेकिंग सेवाएं',
    'cont.sub5': 'तकनीकी सहायता', 'cont.submitBtn': 'संदेश भेजें 📨',
    'foot.brand': 'भारत का सबसे भरोसेमंद विवाह ब्यूरो जो 25 से अधिक वर्षों से परिवारों को परफेक्ट मैच खोजने में मदद कर रहा है।',
    'foot.quick': 'त्वरित लिंक', 'foot.pricing': 'मूल्य निर्धारण',
    'foot.communities': 'समुदाय', 'foot.support': 'सहायता',
    'foot.c1': 'हिंदू विवाह', 'foot.c2': 'मुस्लिम विवाह',
    'foot.c3': 'ईसाई विवाह', 'foot.c4': 'सिख विवाह',
    'foot.c5': 'जैन विवाह', 'foot.c6': 'अंतर्जातीय विवाह',
    'foot.s1': 'गोपनीयता नीति', 'foot.s2': 'नियम और शर्तें',
    'foot.s3': 'अक्सर पूछे जाने वाले प्रश्न', 'foot.s4': 'सहायता केंद्र',
    'foot.s5': 'प्रोफाइल रिपोर्ट', 'foot.s6': 'सुरक्षा युक्तियां',
    'foot.copyright': '© 2024 शुभविवाह मैरेज ब्यूरो. सभी अधिकार सुरक्षित. ❤️ के साथ भारत में बना।',
    'reg.title': 'अपनी प्रोफाइल बनाएं', 'reg.subtitle': 'हजारों परिवारों से जुड़ें। मुफ्त पंजीकरण!',
    'reg.firstName': 'पहला नाम *', 'reg.firstNamePh': 'पहला नाम',
    'reg.lastName': 'अंतिम नाम *', 'reg.lastNamePh': 'अंतिम नाम',
    'reg.profileFor': 'प्रोफाइल किसके लिए *', 'reg.select': 'चुनें',
    'reg.myself': 'मेरे लिए', 'reg.son': 'बेटा', 'reg.daughter': 'बेटी',
    'reg.brother': 'भाई', 'reg.sister': 'बहन',
    'reg.gender': 'लिंग *', 'reg.male': 'पुरुष', 'reg.female': 'महिला',
    'reg.dob': 'जन्म तिथि *', 'reg.religion': 'धर्म *',
    'reg.phone': 'फोन नंबर *', 'reg.email': 'ईमेल पता *',
    'reg.password': 'पासवर्ड बनाएं *', 'reg.passwordPh': 'न्यूनतम 8 अक्षर',
    'reg.agreeText': 'मैं', 'reg.terms': 'नियम और शर्तों',
    'reg.and': 'और', 'reg.privacy': 'गोपनीयता नीति', 'reg.agree2': 'से सहमत हूं',
    'reg.btn': 'मुफ्त प्रोफाइल बनाएं 💍',
    'reg.switchText': 'पहले से खाता है?', 'reg.switchLink': 'यहां लॉगिन करें',
    'log.title': 'वापस स्वागत है!', 'log.subtitle': 'अपनी यात्रा जारी रखने के लिए लॉगिन करें',
    'log.email': 'ईमेल / फोन *', 'log.emailPh': 'ईमेल या फोन नंबर',
    'log.password': 'पासवर्ड *', 'log.passwordPh': 'अपना पासवर्ड दर्ज करें',
    'log.remember': 'मुझे याद रखें', 'log.forgot': 'पासवर्ड भूल गए?',
    'log.btn': 'लॉगिन 🔑', 'log.switchText': 'नए हैं?', 'log.switchLink': 'मुफ्त प्रोफाइल बनाएं',
    'pay.title': 'प्लान अपग्रेड करें', 'pay.subtitle': 'असीमित सुविधाएं अनलॉक करें और जल्दी मैच खोजें!',
    'pay.callText': '💬 प्लान अपग्रेड के लिए हमसे संपर्क करें:',
    'pay.callBtn': '📞 कॉल करें: +91 98765 43210', 'pay.waBtn': '💬 WhatsApp करें',
    'toast.interest':  (n) => `💌 ${n} को रुचि भेजी गई!`,
    'toast.register':  (n) => `🎉 ${n}, स्वागत है! प्रोफाइल बन गई!`,
    'toast.login':     () => `✅ लॉगिन सफल! वापस स्वागत है!`,
    'toast.contact':   (n) => `📨 संदेश भेजा गया, ${n}! हम जल्द संपर्क करेंगे।`,
    'toast.search':    (t) => `🔍 सभी ${t} प्रोफाइल दिखा रहे हैं!`,
    'toast.register2': () => `📋 सभी प्रोफाइल देखने के लिए पंजीकरण करें!`,
  }
};

/* ===========================================
   LANGUAGE SYSTEM
   =========================================== */
let currentLang = localStorage.getItem('svLang') || 'te';
let currentFilter = 'all';

const langMeta = {
  te: { flag: '🇮🇳', label: 'తెలుగు' },
  en: { flag: '🇬🇧', label: 'English' },
  hi: { flag: '🇮🇳', label: 'हिंदी' }
};

function t(key, ...args) {
  const val = T[currentLang][key];
  if (typeof val === 'function') return val(...args);
  return val || T['en'][key] || key;
}

function applyTranslations() {
  document.documentElement.lang = currentLang;

  /* Update all data-i18n text nodes */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = T[currentLang][key];
    if (val !== undefined && typeof val === 'string') {
      /* Use innerHTML for values that might contain <br> */
      if (val.includes('<br>')) { el.innerHTML = val; }
      else { el.textContent = val; }
    }
  });

  /* Update placeholders */
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    const val = T[currentLang][key];
    if (val) el.placeholder = val;
  });

  /* Update language button */
  const meta = langMeta[currentLang];
  document.getElementById('langFlag').textContent  = meta.flag;
  document.getElementById('langLabel').textContent = meta.label;

  /* Highlight active lang option */
  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.classList.remove('active-lang');
    if (btn.getAttribute('onclick').includes(`'${currentLang}'`)) {
      btn.classList.add('active-lang');
    }
  });

  /* Re-render profiles with new language labels */
  renderProfiles(currentFilter);
}

function changeLang(lang) {
  currentLang = lang;
  localStorage.setItem('svLang', lang);
  closeLangMenu();
  applyTranslations();
}

function toggleLangMenu() {
  document.getElementById('langDropdown').classList.toggle('open');
}
function closeLangMenu() {
  document.getElementById('langDropdown').classList.remove('open');
}
/* Close lang dropdown when clicking outside */
document.addEventListener('click', (e) => {
  if (!document.getElementById('langSwitcher').contains(e.target)) {
    closeLangMenu();
  }
});

window.changeLang   = changeLang;
window.toggleLangMenu = toggleLangMenu;

/* ===========================================
   PROFILE DATA
   =========================================== */
const profilesData = [
  { id:1, name:'Priya Sharma',   age:24, type:'bride',   religion:'hindu',    profession:'Software Engineer', education:'B.Tech, JNTU',    city:'Hyderabad',     height:"5'4\"", caste:'Brahmin', horoscope:'Taurus',    income:'8 LPA',  img:'img1.png', about:'Fun-loving, family-oriented. Looking for a kind and understanding partner.' },
  { id:2, name:'Rahul Verma',    age:28, type:'groom',   religion:'hindu',    profession:'Doctor (MBBS)',      education:'MBBS, Osmania',   city:'Hyderabad',     height:"5'10\"",caste:'Kamma',   horoscope:'Gemini',    income:'15 LPA', img:'img2.png', about:'Hardworking and caring doctor. Looking for a life partner with similar values.' },
  { id:3, name:'Ayesha Khan',    age:23, type:'bride',   religion:'muslim',   profession:'Teacher',            education:'M.A. English',    city:'Nizamabad',     height:"5'3\"", caste:'Syed',    horoscope:'Leo',       income:'5 LPA',  img:'img3.png', about:'Simple, cultured, and well-educated from a respectable family.' },
  { id:4, name:'Suresh Naidu',   age:31, type:'groom',   religion:'hindu',    profession:'Civil Engineer',     education:'M.Tech',          city:'Vijayawada',    height:"5'11\"",caste:'Reddy',   horoscope:'Virgo',     income:'12 LPA', img:'img4.png', about:'Responsible and mature person looking for a loving companion.' },
  { id:5, name:'Mary Joseph',    age:26, type:'bride',   religion:'christian',profession:'Nurse',              education:'B.Sc Nursing',    city:'Visakhapatnam', height:"5'5\"", caste:'Christian',horoscope:'Scorpio',  income:'6 LPA',  img:'img2.png', about:'Compassionate and hardworking. Family values are very important to me.' },
  { id:6, name:'Kiran Kumar',    age:29, type:'groom',   religion:'hindu',    profession:'Bank Manager',       education:'MBA Finance',     city:'Warangal',      height:"5'9\"", caste:'Naidu',   horoscope:'Capricorn', income:'14 LPA', img:'img1.png', about:'Stable career, good family background. Seeking a partner to grow together.' },
  { id:7, name:'Sunita Reddy',   age:25, type:'bride',   religion:'hindu',    profession:'CA',                 education:'CA, ICAI',        city:'Guntur',        height:"5'4\"", caste:'Reddy',   horoscope:'Pisces',    income:'18 LPA', img:'img3.png', about:'Independent and ambitious CA. Looking for an equally driven life partner.' },
  { id:8, name:'Mohammed Arif',  age:30, type:'groom',   religion:'muslim',   profession:'IT Professional',    education:'B.Tech CSE',      city:'Hyderabad',     height:"5'10\"",caste:'Sheikh',  horoscope:'Aries',     income:'20 LPA', img:'img4.png', about:'Tech professional at a leading MNC. Looking for a kind-hearted partner.' }
];

/* ===========================================
   SLIDER
   =========================================== */
let currentSlide = 0;
let slideInterval;

function initSlider() {
  const slides     = document.querySelectorAll('.slide');
  const indicators = document.querySelectorAll('.indicator');

  function goTo(n) {
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
  }

  window.goToSlide = (n) => { clearInterval(slideInterval); goTo(n); startAuto(); };

  function startAuto() {
    slideInterval = setInterval(() => goTo(currentSlide + 1), 5000);
  }
  startAuto();
}

/* ===========================================
   NAVBAR
   =========================================== */
function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);

    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
    navLinks.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  });

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior:'smooth' }); closeMenu(); }
    });
  });
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}
window.toggleMenu = toggleMenu;

/* ===========================================
   COUNTER ANIMATION
   =========================================== */
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const step   = target / (2000 / 16);
    let current  = 0;
    const timer  = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target.toLocaleString('en-IN');
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current).toLocaleString('en-IN');
      }
    }, 16);
  });
}

/* ===========================================
   SCROLL REVEAL
   =========================================== */
function initScrollReveal() {
  const selector = '.about-grid,.feature-card,.profile-card,.step-card,.story-card,.plan-card,.contact-card,.contact-form-wrap,.section-header';
  document.querySelectorAll(selector).forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold:0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const heroObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounters(); heroObserver.unobserve(e.target); } });
  }, { threshold:0.5 });
  const hero = document.querySelector('.hero');
  if (hero) heroObserver.observe(hero);
}

/* ===========================================
   PROFILES
   =========================================== */
function renderProfiles(filter = 'all') {
  currentFilter = filter;
  const grid = document.getElementById('profilesGrid');
  const filtered = filter === 'all'
    ? profilesData
    : profilesData.filter(p => p.type === filter || p.religion === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="profile-card reveal" onclick="viewProfile(${p.id})">
      <div class="profile-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <span class="profile-badge">${p.type === 'bride' ? t('prof.brideLabel') : t('prof.groomLabel')}</span>
        <span class="profile-verified">${t('prof.verified')}</span>
      </div>
      <div class="profile-info">
        <h4>${p.name}</h4>
        <div class="profile-details">
          <span>🎂 ${p.age} ${t('prof.years')} | ${p.height}</span>
          <span>💼 ${p.profession}</span>
          <span>📍 ${p.city}</span>
        </div>
        <div class="profile-tags">
          <span class="profile-tag">${p.religion.charAt(0).toUpperCase()+p.religion.slice(1)}</span>
          <span class="profile-tag">${p.caste}</span>
          <span class="profile-tag">${p.income}</span>
        </div>
        <div class="profile-actions">
          <button class="btn-interest" onclick="event.stopPropagation();sendInterest(${p.id},'${p.name}')">${t('prof.interest')}</button>
          <button class="btn-view"     onclick="event.stopPropagation();viewProfile(${p.id})">${t('prof.view')}</button>
        </div>
      </div>
    </div>
  `).join('');

  /* Re-init scroll reveal for new cards */
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold:0.1 });
  grid.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

function filterProfiles(filter, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProfiles(filter);
}
window.filterProfiles = filterProfiles;

function loadMoreProfiles() {
  openModal('registerModal');
  showToast(t('toast.register2'));
}
window.loadMoreProfiles = loadMoreProfiles;

function sendInterest(id, name) {
  showToast(t('toast.interest', name));
}
window.sendInterest = sendInterest;

function viewProfile(id) {
  const p = profilesData.find(pr => pr.id === id);
  if (!p) return;
  const typeLabel = p.type === 'bride' ? t('prof.brideProfile') : t('prof.groomProfile');
  document.getElementById('profileModalContent').innerHTML = `
    <div class="profile-detail">
      <div><img src="${p.img}" alt="${p.name}" class="profile-detail-img" /></div>
      <div class="profile-detail-info">
        <h2>${p.name}</h2>
        <p class="profile-detail-subtitle">${typeLabel} | ${t('prof.verified')}</p>
        <div class="profile-detail-table">
          <div class="detail-row"><span class="detail-label">${t('prof.ageLabel')}</span><span class="detail-value">${p.age} ${t('prof.years')}</span></div>
          <div class="detail-row"><span class="detail-label">${t('prof.heightLabel')}</span><span class="detail-value">${p.height}</span></div>
          <div class="detail-row"><span class="detail-label">${t('prof.religionLabel')}</span><span class="detail-value">${p.religion.charAt(0).toUpperCase()+p.religion.slice(1)}</span></div>
          <div class="detail-row"><span class="detail-label">${t('prof.casteLabel')}</span><span class="detail-value">${p.caste}</span></div>
          <div class="detail-row"><span class="detail-label">${t('prof.educationLabel')}</span><span class="detail-value">${p.education}</span></div>
          <div class="detail-row"><span class="detail-label">${t('prof.profLabel')}</span><span class="detail-value">${p.profession}</span></div>
          <div class="detail-row"><span class="detail-label">${t('prof.cityLabel')}</span><span class="detail-value">${p.city}</span></div>
          <div class="detail-row"><span class="detail-label">${t('prof.incomeLabel')}</span><span class="detail-value">${p.income}</span></div>
          <div class="detail-row"><span class="detail-label">${t('prof.horoLabel')}</span><span class="detail-value">${p.horoscope}</span></div>
        </div>
        <p style="color:var(--text-light);font-size:0.92rem;line-height:1.7;font-style:italic;">"${p.about}"</p>
        <div class="profile-detail-actions">
          <button class="btn-primary" onclick="sendInterest(${p.id},'${p.name}');closeModal('profileModal')">${t('prof.sendInterest')}</button>
          <button class="btn-load-more" onclick="openModal('registerModal');closeModal('profileModal')">${t('prof.viewContact')}</button>
        </div>
      </div>
    </div>`;
  openModal('profileModal');
}
window.viewProfile = viewProfile;

/* ===========================================
   SEARCH
   =========================================== */
function searchProfiles() {
  const gender = document.getElementById('gender').value;
  const type   = (gender === t('hero.bride') || gender === 'Bride' || gender === 'दुल्हन' || gender === 'వధువు') ? 'bride' : 'groom';
  document.getElementById('profiles').scrollIntoView({ behavior:'smooth' });
  setTimeout(() => {
    renderProfiles(type);
    document.querySelectorAll('.filter-btn').forEach(b => {
      const i18nKey = type === 'bride' ? 'prof.fBride' : 'prof.fGroom';
      if (b.getAttribute('data-i18n') === i18nKey) b.classList.add('active');
      else b.classList.remove('active');
    });
    showToast(t('toast.search', type === 'bride' ? t('prof.fBride') : t('prof.fGroom')));
  }, 600);
}
window.searchProfiles = searchProfiles;

/* ===========================================
   MODALS
   =========================================== */
function openModal(id)  { document.getElementById(id).classList.add('active');    document.body.style.overflow = 'hidden'; }
function closeModal(id) { document.getElementById(id).classList.remove('active'); document.body.style.overflow = ''; }
function closeModalOutside(event, id) { if (event.target.id === id) closeModal(id); }
function switchModal(from, to) { closeModal(from); setTimeout(() => openModal(to), 300); }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => { m.classList.remove('active'); document.body.style.overflow = ''; });
  }
});
window.openModal        = openModal;
window.closeModal       = closeModal;
window.closeModalOutside= closeModalOutside;
window.switchModal      = switchModal;

/* ===========================================
   GPS RADAR ENGINE
   =========================================== */
let userLocation = {
  lat: 17.4065,
  lng: 78.4772,
  village: 'బంజారా హిల్స్ (Banjara Hills)',
  district: 'హైదరాబాద్ (Hyderabad)',
  pincode: '500034'
};

let radarTarget = 'grooms'; // Default target: 'grooms' or 'brides'
let radarMaxDist = 10;      // Default distance: 10 KM (options: 5, 10, 50, 100)

const radarProfilesDatabase = [
  { id: 101, name: 'రాజేష్ శర్మ (Rajesh)', type: 'groom', age: 28, profession: 'Software Engineer', village: 'జూబ్లీ హిల్స్ (Jubilee Hills)', district: 'హైదరాబాద్', pincode: '500033', lat: 17.4319, lng: 78.4071, img: 'img2.png' },
  { id: 102, name: 'ప్రియాంక రెడ్డి (Priyanka)', type: 'bride', age: 24, profession: 'Architect', village: 'సోమాజిగూడ (Somajiguda)', district: 'హైదరాబాద్', pincode: '500082', lat: 17.4243, lng: 78.4593, img: 'img1.png' },
  { id: 103, name: 'కిరణ్ నాథ్ (Kiran)', type: 'groom', age: 29, profession: 'Civil Engineer', village: 'మాదాపూర్ (Madhapur)', district: 'హైదరాబాద్', pincode: '500081', lat: 17.4483, lng: 78.3915, img: 'img4.png' },
  { id: 104, name: 'అనుష వర్మ (Anusha)', type: 'bride', age: 25, profession: 'Doctor (BAMS)', village: 'అమీర్‌పేట్ (Ameerpet)', district: 'హైదరాబాద్', pincode: '500016', lat: 17.4375, lng: 78.4482, img: 'img3.png' },
  { id: 105, name: 'సతీష్ బాబు (Satish)', type: 'groom', age: 31, profession: 'Bank Manager', village: 'హైటెక్ సిటీ (HITEC City)', district: 'హైదరాబాద్', pincode: '500081', lat: 17.4435, lng: 78.3772, img: 'img2.png' },
  { id: 106, name: 'స్నేహ లత (Sneha)', type: 'bride', age: 23, profession: 'Fashion Designer', village: 'ఖైరతాబాద్ (Khairatabad)', district: 'హైదరాబాద్', pincode: '500004', lat: 17.4126, lng: 78.4645, img: 'img1.png' },
  { id: 107, name: 'వెంకటేష్ నాయుడు (Venkatesh)', type: 'groom', age: 30, profession: 'Business Owner', village: 'సికింద్రాబాద్ (Secunderabad)', district: 'హైదరాబాద్', pincode: '500003', lat: 17.4399, lng: 78.4983, img: 'img4.png' },
  { id: 108, name: 'దివ్య శర్మ (Divya)', type: 'bride', age: 26, profession: 'HR Specialist', village: 'గచ్చిబౌలి (Gachibowli)', district: 'హైదరాబాద్', pincode: '500032', lat: 17.4401, lng: 78.3489, img: 'img3.png' },
  { id: 109, name: 'రమేష్ రావు (Ramesh)', type: 'groom', age: 32, profession: 'Data Scientist', village: 'ఎల్బీ నగర్ (LB Nagar)', district: 'రంగా రెడ్డి', pincode: '500074', lat: 17.3457, lng: 78.5522, img: 'img2.png' },
  { id: 110, name: 'కావ్య రాణి (Kavya)', type: 'bride', age: 27, profession: 'Chartered Accountant', village: 'అల్వాల్ (Alwal)', district: 'మేడ్చల్', pincode: '500010', lat: 17.5033, lng: 78.5089, img: 'img1.png' },
  { id: 111, name: 'విజయ్ కుమార్ (Vijay)', type: 'groom', age: 29, profession: 'Pilot', village: 'శంషాబాద్ (Shamshabad)', district: 'రంగా రెడ్డి', pincode: '501218', lat: 17.2543, lng: 78.4312, img: 'img4.png' },
  { id: 112, name: 'స్వాతి ప్రసన్న (Swathi)', type: 'bride', age: 25, profession: 'Dentist (MDS)', village: 'భువనగిరి (Bhongir)', district: 'యాదాద్రి', pincode: '508116', lat: 17.5112, lng: 78.8891, img: 'img3.png' },
  { id: 113, name: 'కార్తీక్ రాజు (Karthik)', type: 'groom', age: 30, profession: 'Software Lead', village: 'వరంగల్ (Warangal)', district: 'వరంగల్', pincode: '506002', lat: 17.9689, lng: 79.5941, img: 'img2.png' },
  { id: 114, name: 'భవాని దేవి (Bhavani)', type: 'bride', age: 26, profession: 'Lecturer', village: 'విజయవాడ (Vijayawada)', district: 'ఎన్టీఆర్ జిల్లా', pincode: '520001', lat: 16.5062, lng: 80.6480, img: 'img1.png' },
  { id: 115, name: 'నరేష్ యాదవ్ (Naresh)', type: 'groom', age: 33, profession: 'Govt Officer', village: 'గుంటూరు (Guntur)', district: 'గుంటూరు', pincode: '522002', lat: 16.3067, lng: 80.4365, img: 'img4.png' },
  { id: 116, name: 'మనీషా చోప్రా (Manisha)', type: 'bride', age: 24, profession: 'Biotech Analyst', village: 'విశాఖపట్నం (Vizag)', district: 'విశాఖపట్నం', pincode: '530001', lat: 17.6868, lng: 83.2185, img: 'img3.png' }
];

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

function calculateBearing(lat1, lon1, lat2, lon2) {
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const y = Math.sin(dLon) * Math.cos(lat2 * Math.PI / 180);
  const x = Math.cos(lat1 * Math.PI / 180) * Math.sin(lat2 * Math.PI / 180) -
            Math.sin(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.cos(dLon);
  const brng = Math.atan2(y, x) * 180 / Math.PI;
  return (brng + 360) % 360;
}

function updateRadar() {
  const blipsLayer = document.getElementById('radarBlipsLayer');
  const matchesList = document.getElementById('radarMatchesList');
  if (!blipsLayer || !matchesList) return;

  blipsLayer.innerHTML = '';
  matchesList.innerHTML = '';

  const targetType = radarTarget === 'grooms' ? 'groom' : 'bride';

  const matches = radarProfilesDatabase.map(p => {
    const dist = haversineKm(userLocation.lat, userLocation.lng, p.lat, p.lng);
    const bearing = calculateBearing(userLocation.lat, userLocation.lng, p.lat, p.lng);
    return { ...p, distanceKm: parseFloat(dist.toFixed(1)), bearing };
  }).filter(p => p.type === targetType && p.distanceKm <= radarMaxDist)
    .sort((a, b) => a.distanceKm - b.distanceKm);

  document.getElementById('radarMatchCount').textContent = matches.length;
  document.getElementById('radarMatchesBadge').textContent = matches.length;
  document.getElementById('radarRangeText').textContent = `${radarMaxDist} KM`;
  document.getElementById('radarScanStatus').textContent = matches.length > 0 ? 'MATCHES FOUND' : 'SCANNING...';

  if (matches.length === 0) {
    matchesList.innerHTML = `
      <div style="text-align:center;padding:40px 10px;color:rgba(255,255,255,0.6);">
        <p style="font-size:2.5rem;margin-bottom:10px;">📡</p>
        <p>ఈ పరిధి (${radarMaxDist} KM) లో ప్రస్తుతం ఎలాంటి ప్రొఫైల్స్ లభించలేదు.</p>
        <p style="font-size:0.85rem;margin-top:6px;color:var(--rose);">దూరాన్ని 50 KM లేదా 100 KM కి పెంచండి!</p>
      </div>`;
    return;
  }

  matches.forEach(p => {
    const distRatio = Math.min(p.distanceKm / radarMaxDist, 0.95);
    const radiusPercent = distRatio * 44;
    const angleRad = (p.bearing - 90) * Math.PI / 180;

    const leftPercent = 50 + radiusPercent * Math.cos(angleRad);
    const topPercent  = 50 + radiusPercent * Math.sin(angleRad);

    const firstNameOnly = p.name.split(' ')[0];
    const dotClass = p.type === 'groom' ? 'groom-dot' : 'bride-dot';

    const blipEl = document.createElement('div');
    blipEl.className = 'radar-blip';
    blipEl.style.left = `${leftPercent}%`;
    blipEl.style.top = `${topPercent}%`;
    blipEl.innerHTML = `
      <div class="blip-dot ${dotClass}"></div>
      <div class="blip-label">${firstNameOnly} • ${p.distanceKm} km</div>
    `;
    blipEl.onclick = () => showRadarProfileModal(p);
    blipsLayer.appendChild(blipEl);

    const cardEl = document.createElement('div');
    cardEl.className = 'radar-match-card';
    cardEl.onclick = () => showRadarProfileModal(p);
    cardEl.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="match-avatar" />
      <div class="match-info">
        <h4>${p.name}</h4>
        <div class="match-loc">
          <span>📍 ${p.village}, ${p.district} (${p.pincode})</span>
          <span>💼 ${p.profession}</span>
        </div>
      </div>
      <div class="match-distance-badge">⚡ ${p.distanceKm} KM</div>
    `;
    matchesList.appendChild(cardEl);
  });
}

function setRadarTarget(target) {
  radarTarget = target;
  document.getElementById('radarTargetGrooms').classList.toggle('active', target === 'grooms');
  document.getElementById('radarTargetBrides').classList.toggle('active', target === 'brides');
  updateRadar();
}

function setRadarDist(dist) {
  radarMaxDist = dist;
  document.querySelectorAll('.radar-dist-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim() === `${dist} KM`);
  });
  updateRadar();
}

function locateUserGPS() {
  const display = document.getElementById('currentLocDisplay');
  display.innerHTML = '⌛ GPS స్థానాన్ని స్కాన్ చేస్తున్నాం...';
  
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userLocation.lat = pos.coords.latitude;
        userLocation.lng = pos.coords.longitude;
        display.innerHTML = `📍 సజీవ GPS: ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`;
        showToast('📡 మీ ప్రత్యక్ష GPS స్థానం విజయవంతంగా లభ్యమైంది!');
        updateRadar();
      },
      () => {
        display.innerHTML = '📍 హైదరాబాద్ (500034, డిఫాల్ట్ స్థానం)';
        showToast('⚠️ GPS ఉపయోగంలో డిఫాల్ట్ హైదరాబాద్ స్థానం స్కాన్ చేయబడింది.');
        updateRadar();
      },
      { timeout: 8000 }
    );
  } else {
    showToast('⚠️ మీ బ్రౌజర్‌లో GPS సపోర్ట్ లేదు.');
  }
}

function detectRegistrationGPS() {
  if ("geolocation" in navigator) {
    showToast('⌛ మీ GPS స్థానాన్ని పిన్ చేస్తున్నాం...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userLocation.lat = pos.coords.latitude;
        userLocation.lng = pos.coords.longitude;
        document.getElementById('rVillage').value = 'హైదరాబాద్ (లొకేషన్)';
        document.getElementById('rDistrict').value = 'హైదరాబాద్';
        document.getElementById('rPincode').value = '500034';
        showToast('📍 GPS స్థానం విజయవంతంగా పిన్ చేయబడింది!');
      },
      () => {
        document.getElementById('rVillage').value = 'హైదరాబాద్';
        document.getElementById('rDistrict').value = 'హైదరాబాద్';
        document.getElementById('rPincode').value = '500034';
        showToast('📍 హైదరాబాద్ స్థానం పిన్ చేయబడింది!');
      }
    );
  }
}

function showRadarProfileModal(p) {
  const typeLabel = p.type === 'bride' ? t('prof.brideProfile') : t('prof.groomProfile');
  document.getElementById('profileModalContent').innerHTML = `
    <div class="profile-detail">
      <div><img src="${p.img}" alt="${p.name}" class="profile-detail-img" /></div>
      <div class="profile-detail-info">
        <h2>${p.name}</h2>
        <p class="profile-detail-subtitle">${typeLabel} | ⚡ ${p.distanceKm} KM దగ్గరలో ఉన్నారు</p>
        <div class="profile-detail-table">
          <div class="detail-row"><span class="detail-label">${t('prof.ageLabel')}</span><span class="detail-value">${p.age} ${t('prof.years')}</span></div>
          <div class="detail-row"><span class="detail-label">గ్రామం / ఊరు</span><span class="detail-value">${p.village}</span></div>
          <div class="detail-row"><span class="detail-label">జిల్లా</span><span class="detail-value">${p.district}</span></div>
          <div class="detail-row"><span class="detail-label">పిన్ కోడ్</span><span class="detail-value">${p.pincode}</span></div>
          <div class="detail-row"><span class="detail-label">${t('prof.profLabel')}</span><span class="detail-value">${p.profession}</span></div>
          <div class="detail-row"><span class="detail-label">దూరం (Distance)</span><span class="detail-value">${p.distanceKm} KM</span></div>
        </div>
        <p style="color:var(--text-light);font-size:0.92rem;line-height:1.7;font-style:italic;">"మీ రాడార్ పరిధి లోకి వచ్చిన సజీవ ప్రొఫైల్."</p>
        <div class="profile-detail-actions">
          <button class="btn-primary" onclick="sendInterest(${p.id},'${p.name}');closeModal('profileModal')">${t('prof.sendInterest')}</button>
          <button class="btn-load-more" onclick="openModal('registerModal');closeModal('profileModal')">${t('prof.viewContact')}</button>
        </div>
      </div>
    </div>`;
  openModal('profileModal');
}

window.setRadarTarget = setRadarTarget;
window.setRadarDist = setRadarDist;
window.locateUserGPS = locateUserGPS;
window.detectRegistrationGPS = detectRegistrationGPS;
window.showRadarProfileModal = showRadarProfileModal;

/* ===========================================
   FORM SUBMISSIONS
   =========================================== */
function submitRegister(e) {
  e.preventDefault();
  const fname = document.getElementById('rFirstName').value;
  const lname = document.getElementById('rLastName').value;
  const gender = document.getElementById('rGender').value;
  const village = document.getElementById('rVillage').value || 'హైదరాబాద్';
  const district = document.getElementById('rDistrict').value || 'హైదరాబాద్';
  const pincode = document.getElementById('rPincode').value || '500034';

  const newType = (gender === 'స్త్రీ' || gender === 'Female' || gender === 'महिला') ? 'bride' : 'groom';

  // Automatically insert newly registered user into radar!
  radarProfilesDatabase.unshift({
    id: Date.now(),
    name: `${fname} ${lname}`,
    type: newType,
    age: 25,
    profession: 'నమోదు అయిన ప్రొఫైల్',
    village: village,
    district: district,
    pincode: pincode,
    lat: userLocation.lat + (Math.random() * 0.04 - 0.02),
    lng: userLocation.lng + (Math.random() * 0.04 - 0.02),
    img: newType === 'bride' ? 'img1.png' : 'img2.png'
  });

  closeModal('registerModal');
  showToast(t('toast.register', fname));
  document.getElementById('registerForm').reset();
  
  // Set radar target to opposite gender of newly registered user
  setRadarTarget(newType === 'bride' ? 'grooms' : 'brides');
  updateRadar();
}
function submitLogin(e) {
  e.preventDefault();
  closeModal('loginModal');
  showToast(t('toast.login'));
  document.getElementById('loginForm').reset();
}
function submitContact(e) {
  e.preventDefault();
  const name = document.getElementById('cName').value;
  showToast(t('toast.contact', name));
  document.getElementById('contactForm').reset();
}
window.submitRegister = submitRegister;
window.submitLogin    = submitLogin;
window.submitContact  = submitContact;

/* ===========================================
   TOAST
   =========================================== */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}
window.showToast = showToast;

/* ===========================================
   SCROLL TO TOP
   =========================================== */
function scrollToTop() { window.scrollTo({ top:0, behavior:'smooth' }); }
window.scrollToTop = scrollToTop;

/* ===========================================
   INIT
   =========================================== */
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  initNavbar();
  initScrollReveal();
  applyTranslations();   /* Apply saved/default language on load */
  updateRadar();         /* Initialize GPS Radar display */

  document.querySelectorAll('.feature-card').forEach((c, i) => { c.style.transitionDelay = `${i * 0.06}s`; });
  document.querySelectorAll('.step-card').forEach((c, i)    => { c.style.transitionDelay = `${i * 0.1}s`; });

  setTimeout(animateCounters, 800);
});
