/* =============================================
   Open2 — Bilingual Translation Engine
   English (en) | Malayalam (ml)
   ============================================= */

const translations = {
  en: {
    /* ── Navigation ── */
    'nav.about':        'About',
    'nav.approach':     'Our Approach',
    'nav.initiatives':  'Initiatives',
    'nav.community':    'Community',
    'nav.contact':      'Contact',
    'nav.discord':      'Join Discord',
    'nav.lang-toggle':  'മലയാളം',

    /* ── Trust strip ── */
    'trust.1': 'Community-Driven',
    'trust.2': 'People First',
    'trust.3': 'Local Action',
    'trust.4': 'Ideas to Action',
    'trust.5': 'Everyone Contributes',
    'trust.6': 'Open Source',
    'trust.7': 'Kerala &amp; Beyond',
    'trust.8': 'Chavarundo Initiative',

    /* ── Hero ── */
    'hero.badge':   'A Community Movement',
    'hero.h1':      'Problems belong to<br /><em>all of us.</em><br />So do the solutions.',
    'hero.sub':     'Every community faces challenges. Open2 brings together people who believe we can solve them — through collaboration, volunteering, local action, and technology.',
    'hero.cta1':    'Join the Movement',
    'hero.cta2':    'Explore Our Work',

    /* ── Why section ── */
    'why.label':        'Why We Exist',
    'why.h2':           'We see problems every day.<br />Open2 asks: what if we didn\'t wait?',
    'why.p1':           'Every day, people encounter challenges in their communities — waste on the roadside, public spaces left neglected, students without opportunities, voices that go unheard.',
    'why.p2':           'Most people wait for governments, organizations, or someone else to act. Open2 was created around a different belief.',
    'why.quote':        '"The people closest to a problem are often the people best positioned to help solve it."',
    'why.p3':           'When communities combine technology, volunteering, local knowledge, and collective effort — meaningful change becomes possible. Open2 exists to connect people who care and help turn ideas into action.',
    'why.p4':           'We are not building products for communities.<br />We are communities building solutions for ourselves.',
    'why.c1.title':     'Communities as the engine',
    'why.c1.text':      'Real change doesn\'t come from outside. It grows from within communities, from people who care enough to act.',
    'why.c2.title':     'People first, always',
    'why.c2.text':      'Technology is a tool, not the answer. People — their knowledge, passion, and effort — make solutions work.',
    'why.c3.title':     'Anyone can contribute',
    'why.c3.text':      'You don\'t need a degree, a title, or special skills. You need to care about your community and be willing to act.',

    /* ── Approach ── */
    'approach.label':  'How We Work',
    'approach.h2':     'Our approach to community change',
    'approach.sub':    'Open2 brings together three forces that amplify each other — and together they create something none can achieve alone.',
    'p1.title':        'Technology',
    'p1.text':         'We build practical tools that help communities identify, document, and solve problems. Not complex systems — simple, human tools that anyone can use.',
    'p1.t1': 'Open Source', 'p1.t2': 'Community-Built', 'p1.t3': 'Accessible',
    'p2.title':        'Volunteering',
    'p2.text':         'Ideas are only the beginning. Open2 encourages people to contribute their time, skills, and energy to make things actually happen in their communities.',
    'p2.t1': 'Time', 'p2.t2': 'Skills', 'p2.t3': 'Effort',
    'p3.title':        'Community Action',
    'p3.text':         'The most powerful force is people coming together around a shared challenge. Open2 helps communities organize, collaborate, and take meaningful action.',
    'p3.t1': 'Collaboration', 'p3.t2': 'Local Action', 'p3.t3': 'Shared Goals',

    /* ── Problems ── */
    'prob.label':   'Areas of Impact',
    'prob.h2':      'Problems we care about',
    'prob.sub':     'These are not abstract issues. They are the lived realities of communities across Kerala and beyond.',
    'pr1.title':    'Environment & Clean Communities',
    'pr1.text':     'Waste, pollution, and neglected public spaces affect everyone. Communities can lead the effort to restore and protect their surroundings.',
    'pr2.title':    'Education & Learning',
    'pr2.text':     'Students need access to opportunities, mentorship, and resources — especially those in communities where systems have failed them.',
    'pr3.title':    'Health & Well-being',
    'pr3.text':     'Healthy communities depend on accessible information, mental health support, and people who look out for one another.',
    'pr4.title':    'Civic Participation',
    'pr4.text':     'Local issues need local voices. Open2 believes every citizen has a role to play in shaping the community they live in.',
    'pr5.title':    'Emerging Technologies for Public Benefit',
    'pr5.text':     'New technologies can serve communities — but only if communities understand and shape them. Open2 helps bridge that gap.',

    /* ── Chavarundo ── */
    'chav.badge':   'Active Initiative',
    'chav.h2':      'Chavarundo — Waste Reporting for Communities',
    'chav.p1':      'Chavarundo is our first active initiative — a community-driven waste reporting platform that helps citizens identify and report public waste locations.',
    'chav.p2':      'When someone spots waste on a roadside, they can report it through Chavarundo. The report becomes visible to volunteers, community members, and local authorities — so collective action can happen.',
    'chav.p3':      'It\'s not about the technology. It\'s about creating a shared responsibility for the spaces we all live in.',
    'chav.s1':      'Community Reports',
    'chav.s1s':     'Citizens pinpointing real problems',
    'chav.s2':      'Volunteer Action',
    'chav.s2s':     'People responding and cleaning',
    'chav.s3':      'Cleaner Spaces',
    'chav.s3s':     'Communities taking ownership',
    'chav.cta':     'Join Chavarundo',
    'chav.float1.t': 'Waste Reported',
    'chav.float1.s': 'Pattom Junction, Trivandrum',
    'chav.float2.t': 'Volunteers Dispatched',
    'chav.float2.s': '3 community members',

    /* ── Idea ── */
    'idea.label':   'The Next Initiative',
    'idea.h2':      'Open2 is not limited to a single project',
    'idea.text':    'If you see a challenge in your community and believe people can work together to solve it — we want to hear from you. The next initiative could start with your idea.',
    'idea.cta':     '💬 Share an Idea',

    /* ── Contribute ── */
    'con.label':    'Get Involved',
    'con.h2':       'Everyone Can Contribute',
    'con.sub':      'You don\'t need technical skills or special training. If you care about your community, there is a place for you in Open2.',
    'con.c1':       'Identify Problems',    'con.c1s': 'Spot and report challenges in your community',
    'con.c2':       'Volunteer',            'con.c2s': 'Give your time and effort to community action',
    'con.c3':       'Share Knowledge',      'con.c3s': 'Bring your expertise, lived experience, or local insight',
    'con.c4':       'Test Solutions',       'con.c4s': 'Try our tools and tell us what works for real people',
    'con.c5':       'Create Awareness',     'con.c5s': 'Share our mission and bring more people into the movement',
    'con.c6':       'Organize Activities',  'con.c6s': 'Help coordinate drives, cleanups, and community events',
    'con.c7':       'Build Technology',     'con.c7s': 'Contribute code, design, or content to our open projects',
    'con.c8':       'Support Efforts',      'con.c8s': 'Cheer, encourage, and strengthen the community spirit',
    'con.quote':    '"Whatever you can offer — an hour, a skill, an idea, or simply your presence — makes the community stronger."',
    'con.cta':      'Find Your Way to Contribute',

    /* ── Community ── */
    'comm.label':   'Connect With Us',
    'comm.h2':      'Our community lives on Discord',
    'comm.p1':      'Discord is where Open2 comes alive. It\'s where people discuss community challenges, share ideas, collaborate on projects, ask questions, and support each other. It\'s where the movement happens every day.',
    'comm.p2':      'No application required. No gatekeeping. Just people who care about making things better.',
    'disc.title':   'Join Discord',
    'disc.sub':     'Discuss ideas, find collaborators, and be part of the conversation',
    'insta.title':  'Follow on Instagram',
    'insta.sub':    'Stories, updates, and glimpses of our community in action',

    /* ── Final CTA ── */
    'final.label':  'Take the First Step',
    'final.h2':     'Change starts when<br /><em style="font-style:italic;color:var(--emerald-400);">people decide to act.</em>',
    'final.text':   'Open2 exists because communities are stronger when people work together. Whether you contribute an idea, a skill, a few hours of volunteering, or simply your voice — you can help create meaningful change.',
    'final.cta':    'Become Part of the Community',

    /* ── Footer ── */
    'foot.tagline': '"For the people. By the people."',
    'foot.desc':    'Open2 brings together people, ideas, technology, and community action to solve real-world challenges and create positive impact.',
    'foot.col1':    'Movement',
    'foot.col2':    'Community',
    'foot.col3':    'Connect',
    'foot.f1':  'About Open2',  'foot.f2': 'Our Approach', 'foot.f3': 'Impact Areas', 'foot.f4': 'Initiatives',
    'foot.c1':  'Get Involved', 'foot.c2': 'Share an Idea','foot.c3': 'Discord',       'foot.c4': 'Instagram',
    'foot.n1':  'Contact',      'foot.n2': 'Join Discord', 'foot.n3': 'Chavarundo',    'foot.n4': 'Propose Initiative',
    'foot.copy': '© 2024 Open2. A community movement, not a company.',
    'foot.l1': 'Privacy', 'foot.l2': 'Open Source', 'foot.l3': 'Discord',
  },

  ml: {
    /* ── Navigation ── */
    'nav.about':        'ഞങ്ങളെ കുറിച്ച്',
    'nav.approach':     'ഞങ്ങളുടെ വഴി',
    'nav.initiatives':  'സംരംഭങ്ങൾ',
    'nav.community':    'സമൂഹം',
    'nav.contact':      'ബന്ധപ്പെടൂ',
    'nav.discord':      'ഡിസ്‌കോർഡ് ചേരൂ',
    'nav.lang-toggle':  'English',

    /* ── Trust strip ── */
    'trust.1': 'ജനകീയ ദൗത്യം',
    'trust.2': 'ആദ്യം ആൾക്കാർ',
    'trust.3': 'നാടൻ ശക്തി',
    'trust.4': 'ആശയം, പ്രവൃത്തി',
    'trust.5': 'ഒക്കെ ഒരുമിച്ചു',
    'trust.6': 'ഓപ്പൺ സോഴ്‌സ്',
    'trust.7': 'കേരളവും ലോകവും',
    'trust.8': 'ചവറുണ്ടോ',

    /* ── Hero ── */
    'hero.badge':   'ഒരു ജനകീയ പ്രസ്ഥാനം',
    'hero.h1':      'ഈ പ്രശ്‌നങ്ങൾ<br /><em>നമ്മൾ ഒരുമിച്ചു കാണുന്നവ.</em><br />പരിഹാരവും ഒരുമിച്ചുണ്ടാക്കാം.',
    'hero.sub':     'ഓരോ നാടും ഓരോ വെല്ലുവിളി നേരിടുന്നുണ്ട്. ആ വെല്ലുവിളികൾ ഒരുമിച്ചു നേരിടാൻ ആളുകളെ കൂട്ടിയിണക്കുകയാണ് Open2 — സഹകരണം, സ്വമേധാ സേവനം, നാടിന്റെ ശക്തി, സാങ്കേതിക വിദ്യ ഒക്കെ ഉപകരണങ്ങളാക്കി.',
    'hero.cta1':    'പ്രസ്ഥാനത്തിൽ ചേരൂ',
    'hero.cta2':    'ഞങ്ങളുടെ പ്രവർത്തനം',

    /* ── Why section ── */
    'why.label':        'ഞങ്ങൾ ഇവിടെ ഉള്ളതെന്തിന്?',
    'why.h2':           'ദിവസവും ചുറ്റും പ്രശ്‌നങ്ങൾ കാണുന്നു.<br />Open2 ചോദിക്കുന്നു — ഇനി കാത്തിരിക്കണോ?',
    'why.p1':           'തെരുവിൽ കൂടിക്കിടക്കുന്ന മാലിന്യം, അനാഥമായ പൊതുഇടങ്ങൾ, അവസരം കിട്ടാതെ കുഴങ്ങുന്ന കുട്ടികൾ, ആരും ചെവിക്കൊള്ളാത്ത ശബ്ദങ്ങൾ — ഇതൊക്കെ ദിവസവും നമ്മൾ കണ്ണുകൊണ്ടു കാണുന്ന കാര്യങ്ങൾ.',
    'why.p2':           '"ഗവൺമെന്റ് ചെയ്‌തോളും", "ആരെങ്കിലും ചെയ്‌തോളും" — ഭൂരിഭാഗം ആളുകളും ഇങ്ങനെ ചിന്തിക്കും. Open2 ഒരു വ്യത്യസ്ത ചോദ്യം ചോദിക്കുന്നു — "നമ്മൾ തന്നെ ചെയ്‌താലോ?"',
    'why.quote':        '"ഒരു പ്രശ്‌നത്തിന്റെ ഏറ്റവും അടുത്ത് നിൽക്കുന്ന ആളാണ്, ആ പ്രശ്‌നം ഏറ്റവും ആഴത്തിൽ മനസ്സിലാക്കുന്നത്. അതുകൊണ്ടുതന്നെ, ആ ആൾക്കാണ് പരിഹാരം കണ്ടെത്താൻ ഏറ്റവും ശേഷിയുള്ളത്."',
    'why.p3':           'സാങ്കേതിക വിദ്യ, സ്വമേധാ സേവനം, നാടിന്റെ അറിവ്, ഒരുമിച്ചുള്ള ശ്രമം — ഇവ ഒത്തൊരുമിക്കുമ്പോൾ അർഥമുള്ള മാറ്റം സംഭവിക്കും. ആ ഒത്തൊരുമ ഉണ്ടാക്കുകയാണ് Open2-ന്റെ ദൗത്യം.',
    'why.p4':           'ഞങ്ങൾ സമൂഹത്തിന് "ഉൽപ്പന്നങ്ങൾ" നൽകുകയല്ല.<br />ഞങ്ങൾ സ്വയം ആ സമൂഹം തന്നെയാണ്.',
    'why.c1.title':     'സമൂഹമാണ് ശക്തി',
    'why.c1.text':      'മാറ്റം ഒരിക്കലും പുറത്ത് നിന്ന് വരില്ല. ഉള്ളിൽ നിന്ന് — ആ നാട്ടിൽ ജീവിക്കുന്ന, ഇഷ്ടപ്പെടുന്ന ആളുകളിൽ നിന്ന് — മാത്രമേ ഉണ്ടാകൂ.',
    'why.c2.title':     'ആദ്യം മനുഷ്യൻ',
    'why.c2.text':      'സാങ്കേതിക വിദ്യ ഒരു ഉപകരണം മാത്രം. ഉത്തരം ആ ഉപകരണം ഉപയോഗിക്കുന്ന ആൾക്കാർക്കകത്താണ്.',
    'why.c3.title':     'ആർക്കും ഭാഗമാകാം',
    'why.c3.text':      'ഒരു ഡിഗ്രിയോ, ഒരു ഉദ്യോഗമോ, ഒരു പ്രത്യേക കഴിവോ ഒന്നും വേണ്ട. നിങ്ങളുടെ നാടിനോടൊരു ഇഷ്ടം മതി, ഒരു ചെറിയ ചുവടുവയ്പ്പ് മതി.',

    /* ── Approach ── */
    'approach.label':  'ഞങ്ങളുടെ വഴി',
    'approach.h2':     'നാടിനെ മാറ്റാൻ ഞങ്ങൾ ചെയ്യുന്നത്',
    'approach.sub':    'Open2 മൂന്ന് ശക്തികൾ ഒരുമിക്കുന്നു — ഒന്നൊന്നായെടുത്താൽ ചെറുത്, ഒരുമിക്കുമ്പോൾ ഒന്നിനും തടയാൻ കഴിയാത്തത്.',
    'p1.title':        'സാങ്കേതിക വിദ്യ',
    'p1.text':         'ആരും ഉപയോഗിക്കാൻ കഴിയുന്ന ലളിതമായ ഉപകരണങ്ങൾ. സമൂഹത്തിന്റെ പ്രശ്‌നങ്ങൾ കണ്ടെത്താനും, രേഖപ്പെടുത്താനും, പരിഹരിക്കാനും.',
    'p1.t1': 'ഓപ്പൺ സോഴ്‌സ്', 'p1.t2': 'സമൂഹം നിർമ്മിക്കുന്നത്', 'p1.t3': 'ആർക്കും ഉപയോഗിക്കാം',
    'p2.title':        'സ്വമേധാ സേവനം',
    'p2.text':         'ആശയം ഒരു ആദ്യ ചുവടുമാത്രം. ആ ആശയം ജീവൻ വയ്ക്കണമെങ്കിൽ ആളുകൾ ഇറങ്ങണം, സമയം ചെലവഴിക്കണം, ശ്രമിക്കണം. Open2 ആ ആളുകൾക്ക് ഒരു ഇടം ഒരുക്കുന്നു.',
    'p2.t1': 'സമയം', 'p2.t2': 'കഴിവ്', 'p2.t3': 'ശ്രമം',
    'p3.title':        'ഒരുമിച്ചുള്ള പ്രവർത്തനം',
    'p3.text':         'ഒരൊറ്റ ആൾക്ക് ചെയ്യാൻ കഴിയാത്തത്, നൂറുപേർ ഒരുമിക്കുമ്പോൾ നടക്കും. ആ ഒരുമ ഉണ്ടാക്കുകയാണ് Open2.',
    'p3.t1': 'സഹകരണം', 'p3.t2': 'നാടൻ ശക്തി', 'p3.t3': 'ഒരേ ലക്ഷ്യം',

    /* ── Problems ── */
    'prob.label':   'ഞങ്ങൾ ശ്രദ്ധിക്കുന്ന ഇടങ്ങൾ',
    'prob.h2':      'ഈ പ്രശ്‌നങ്ങൾ നമ്മൾ ഒരുമിച്ചു നേരിടും',
    'prob.sub':     'ഇവ ദൂരെ ഇരുന്ന് ചർച്ച ചെയ്യുന്ന കാര്യങ്ങളല്ല. ഈ നാട്ടിൽ ജീവിക്കുന്ന ആളുകൾ ദിവസവും അനുഭവിക്കുന്ന യാഥാർഥ്യങ്ങൾ.',
    'pr1.title':    'ശുദ്ധമായ ചുറ്റുപാട്',
    'pr1.text':     'തെരുവിലെ മാലിന്യം, വൃത്തിഹീനമായ പൊതുഇടങ്ങൾ — ഇതൊക്കെ നമ്മൾ ഒരുമിച്ചു മാറ്റിയെടുക്കാം.',
    'pr2.title':    'വിദ്യാഭ്യാസവും അവസരവും',
    'pr2.text':     'ഓരോ കുട്ടിക്കും ഒരു ഭാവിയുണ്ട്. ആ ഭാവി കാണാൻ വേണ്ട ശരിയായ ഉപദേശവും അവസരവും ഒരുക്കിക്കൊടുക്കാൻ നമ്മൾക്ക് കഴിയണം.',
    'pr3.title':    'ആരോഗ്യവും ക്ഷേമവും',
    'pr3.text':     'അയൽക്കാർ പരസ്പരം ശ്രദ്ധിക്കുമ്പോൾ ആ സമൂഹം ആരോഗ്യകരമാകുന്നു. ഒരു കൈത്താങ്ങ്, ഒരു ശരിയായ വിവരം — ഇതൊക്കെ നൽകാൻ ഒരു ഇടം ആവശ്യമാണ്.',
    'pr4.title':    'പൗര ശബ്ദം',
    'pr4.text':     'ഈ നാടിനെ കുറിച്ചുള്ള തീരുമാനങ്ങൾ ഈ നാട്ടുകാർ തന്നെ എടുക്കണം. നിങ്ങളുടെ ശബ്ദം, നിങ്ങളുടെ ആശയം — അതിനൊരു ശക്തിയുണ്ട്.',
    'pr5.title':    'ജനനന്മക്കുള്ള സാങ്കേതിക വിദ്യ',
    'pr5.text':     'ഓരോ പുതിയ സാങ്കേതിക വിദ്യയും ജനങ്ങൾക്കുവേണ്ടി ഉപയോഗിക്കണം. ആ ഉപകരണങ്ങൾ ജനം തന്നെ രൂപകൽപ്പന ചെയ്യണം — Open2 ആ ഇടം ഒരുക്കുന്നു.',

    /* ── Chavarundo ── */
    'chav.badge':    'ഞങ്ങളുടെ ആദ്യ ചുവടുവയ്പ്പ്',
    'chav.h2':       'ചവറുണ്ടോ — ശുദ്ധ കേരളത്തിനുവേണ്ടി',
    'chav.p1':       'ചവറുണ്ടോ ഞങ്ങളുടെ ആദ്യ സംരംഭമാണ്. തെരുവിൽ കൂടിക്കിടക്കുന്ന മാലിന്യം ഫോണിൽ ഒറ്റ ക്ലിക്കിൽ റിപ്പോർട്ട് ചെയ്യാം — ആ റിപ്പോർട്ട് സ്വയംസേവകർക്കും അധികൃതർക്കും ഒരേ ഇടത്ത് ലഭ്യമാകും.',
    'chav.p2':       'ഒരാൾ ഒരു മാലിന്യ കൂമ്പ് കാണുന്നു, ഫോണിൽ അടയാളപ്പെടുത്തുന്നു. ആ ഒറ്റ ക്ലിക്ക് ഒരു കൂട്ടായ പ്രതികരണത്തിന്റെ തുടക്കമാകുന്നു.',
    'chav.p3':       'ഇതൊരു ആപ്പ് കഥ മാത്രമല്ല. "ഈ ഇടം നമ്മൾ ഒരുമിച്ചു ശ്രദ്ധിക്കണം" എന്ന ഒരു ഉണർവ്വ് ഉണ്ടാക്കുന്നതിന്റെ കഥയാണ്.',
    'chav.s1':       'കമ്മ്യൂണിറ്റി റിപ്പോർട്ടുകൾ',
    'chav.s1s':      'ആളുകൾ കണ്ടെത്തുന്ന, ശ്രദ്ധിക്കുന്ന',
    'chav.s2':       'സ്വയംസേവക ശ്രമം',
    'chav.s2s':      'ഇറങ്ങി ചെയ്യുന്നവർ',
    'chav.s3':       'ശുദ്ധ ഇടങ്ങൾ',
    'chav.s3s':      'ഉത്തരവാദിത്തം ഏറ്റെടുക്കുന്ന സമൂഹം',
    'chav.cta':      'ചവറുണ്ടോ-യിൽ ചേരൂ',
    'chav.float1.t': 'മാലിന്യം കണ്ടെത്തി!',
    'chav.float1.s': 'പട്ടം ജംഗ്ഷൻ, തിരുവനന്തപുരം',
    'chav.float2.t': 'സ്വയംസേവകർ ഇറങ്ങി',
    'chav.float2.s': '3 കമ്മ്യൂണിറ്റി അംഗങ്ങൾ',

    /* ── Idea ── */
    'idea.label':   'അടുത്ത ആശയം നിങ്ങളുടേത്',
    'idea.h2':      'ഒരൊറ്റ പദ്ധതിയിൽ ഞങ്ങൾ ഒതുങ്ങുന്നില്ല',
    'idea.text':    'നിങ്ങളുടെ നാട്ടിൽ ഒരു പ്രശ്‌നം കാണുന്നുണ്ടോ? "ഇത് ശരിയാക്കണം" എന്ന് തോന്നാറുണ്ടോ? ആ ആശയം ഞങ്ങൾക്ക് പറഞ്ഞുതരൂ — Open2-ന്റെ അടുത്ത ചുവടുവയ്പ്പ് നിങ്ങളിൽ നിന്ന് ആരംഭിക്കും.',
    'idea.cta':     '💬 ആശയം പങ്കുവയ്ക്കൂ',

    /* ── Contribute ── */
    'con.label':    'ഉൾപ്പെടൂ',
    'con.h2':       'ഏത് ആൾക്കും ഒരു ഭാഗം ഉണ്ട്',
    'con.sub':      'ടെക് അറിയണോ? ഒന്നും വേണ്ട. ഈ നാട്ടിൽ ഒരു മാറ്റം ഉണ്ടാകണം എന്ന് തോന്നുന്നുവെങ്കിൽ — Open2-ൽ നിങ്ങൾക്ക് ഒരിടമുണ്ട്.',
    'con.c1':       'പ്രശ്‌നങ്ങൾ കണ്ടെത്തൂ',        'con.c1s': 'ചുറ്റുമുള്ള പ്രശ്‌നങ്ങൾ ശ്രദ്ധിക്കൂ, ആ ഇടത്ത് ഒരു ശബ്ദമാകൂ',
    'con.c2':       'സ്വയംസേവകനാകൂ',               'con.c2s': 'ഒരു മണിക്കൂർ, ഒരു ദിവസം — നിങ്ങൾ ഇറങ്ങുന്നത് ഒരു മാറ്റം ഉണ്ടാക്കും',
    'con.c3':       'അറിവ് നൽകൂ',                  'con.c3s': 'നിങ്ങൾക്കറിയുന്ന ഏത് കാര്യവും ഒരു ഉപകരണമാകും',
    'con.c4':       'ഉപകരണങ്ങൾ ഉപയോഗിക്കൂ',        'con.c4s': 'ഉപയോഗിക്കൂ, ഉപദേശം നൽകൂ — ഒരുമിച്ചു ഇത് നന്നാക്കും',
    'con.c5':       'ശബ്ദം പ്രചരിപ്പിക്കൂ',         'con.c5s': 'ഒരു ഷെയർ, ഒരു കഥ — കൂടുതൽ ആളുകൾ ചേരും',
    'con.c6':       'ഒരുക്കിക്കൊടുക്കൂ',            'con.c6s': 'ഒരു ക്ലീൻ‌അപ്, ഒരു ഡ്രൈവ് — ഒരുക്കാൻ ഞങ്ങൾ കൂടെ ഉണ്ട്',
    'con.c7':       'സാങ്കേതിക വിദ്യ നിർമ്മിക്കൂ',  'con.c7s': 'കോഡോ, ഡിസൈനോ, ഉള്ളടക്കമോ — ഒക്കെ വേണ്ടതാണ്',
    'con.c8':       'ശക്തി പകർന്നുനൽകൂ',            'con.c8s': 'ഒരു "ആകട്ടേ" പോലും ഒരാൾക്ക് ഊർജ്ജം നൽകും',
    'con.quote':    '"ഒരു മണിക്കൂറോ, ഒരു ആശയമോ, ഒരു ചെറിയ കൈത്താങ്ങോ — ഏതായാലും നിങ്ങൾ ഈ സമൂഹത്തെ കൂടുതൽ ശക്തമാക്കുന്നു."',
    'con.cta':      'നിങ്ങൾക്കു ചേർന്ന ഭാഗം കണ്ടെത്തൂ',

    /* ── Community ── */
    'comm.label':   'ഞങ്ങളോടൊപ്പം ചേരൂ',
    'comm.h2':      'ഡിസ്‌കോർഡ് — Open2 ജീവൻ വയ്ക്കുന്ന ഇടം',
    'comm.p1':      'ഇവിടെ ആളുകൾ ചർച്ച ചെയ്യുന്നു, ആശയങ്ങൾ പങ്കുവയ്ക്കുന്നു, ഒരുമിച്ചു ചിന്തിക്കുന്നു. ഒരു ഡിജിറ്റൽ ചത്വരം — ദിവസവും Open2 ഇവിടെ ഉണ്ടാകുന്നു.',
    'comm.p2':      'ഒരു അഭ്യർഥനയും ഇല്ല, ഒരു ഫോമും ഇല്ല. നിങ്ങൾ ഇഷ്ടപ്പെട്ടാൽ കേറി വരൂ, ഇഷ്ടമായ ഭാഗം ഏറ്റെടുക്കൂ.',
    'disc.title':   'ഡിസ്‌കോർഡ് ചേരൂ',
    'disc.sub':     'ആശയങ്ങൾ ചർച്ച ചെയ്യൂ, കൂട്ടുകാരെ കണ്ടെത്തൂ, ഒരു ഭാഗമാകൂ',
    'insta.title':  'ഇൻസ്റ്റഗ്രാം ഫോളോ ചെയ്യൂ',
    'insta.sub':    'ചിത്രങ്ങൾ, കഥകൾ, Open2-ന്റെ ജീവൻ',

    /* ── Final CTA ── */
    'final.label':  'ആദ്യ ചുവടു വയ്ക്കൂ',
    'final.h2':     'ആളുകൾ ഇറങ്ങി<br /><em style="font-style:italic;color:var(--emerald-400);">തീരുമാനിക്കുമ്പോൾ</em><br />മാറ്റം ആരംഭിക്കുന്നു.',
    'final.text':   'ഒരു ആശയം, ഒരു കഴിവ്, ഒരു ദിവസം, ഒരു ശബ്ദം — ഇതൊക്കെ ഉണ്ടെങ്കിൽ Open2-ൽ ഒരു ഭാഗം നിങ്ങൾക്കുണ്ട്. ഒരുമിച്ചു ചേർന്ന്, ഒരു കാര്യം ആക്കി, മാറ്റം ഉണ്ടാക്കാൻ കഴിയും.',
    'final.cta':    'ഈ സമൂഹത്തിന്റെ ഭാഗമാകൂ',

    /* ── Footer ── */
    'foot.tagline': '"ജനങ്ങൾക്കായി. ജനങ്ങളാൽ."',
    'foot.desc':    'ആളുകൾ, ആശയങ്ങൾ, സാങ്കേതിക വിദ്യ, ഒരുമിച്ചുള്ള ശ്രമം — ഇതൊക്കെ ചേർത്ത് Open2 മാറ്റം ഉണ്ടാക്കുന്നു.',
    'foot.col1':    'പ്രസ്ഥാനം',
    'foot.col2':    'സമൂഹം',
    'foot.col3':    'ബന്ധം',
    'foot.f1': 'Open2 പരിചയം', 'foot.f2': 'ഞങ്ങളുടെ വഴി', 'foot.f3': 'ഞങ്ങൾ ശ്രദ്ധിക്കുന്ന ഇടങ്ങൾ', 'foot.f4': 'സംരംഭങ്ങൾ',
    'foot.c1': 'ഉൾപ്പെടൂ',      'foot.c2': 'ആശയം പങ്കുവയ്ക്കൂ', 'foot.c3': 'ഡിസ്‌കോർഡ്', 'foot.c4': 'ഇൻസ്റ്റഗ്രാം',
    'foot.n1': 'ബന്ധപ്പെടൂ',    'foot.n2': 'ഡിസ്‌കോർഡ് ചേരൂ',  'foot.n3': 'ചവറുണ്ടോ',   'foot.n4': 'ഒരു സംരംഭം നിർദ്ദേശിക്കൂ',
    'foot.copy': '© 2024 Open2. ഒരു ജനകീയ പ്രസ്ഥാനം, ഒരു കമ്പനിയല്ല.',
    'foot.l1': 'സ്വകാര്യത', 'foot.l2': 'ഓപ്പൺ സോഴ്‌സ്', 'foot.l3': 'ഡിസ്‌കോർഡ്',
  }
};

/* ============================================================
   LANGUAGE ENGINE
   ============================================================ */

const LANG_KEY = 'open2_lang';

function getStoredLang() {
  return localStorage.getItem(LANG_KEY) || null;
}

function setLang(lang, skipPicker) {
  localStorage.setItem(LANG_KEY, lang);
  applyTranslations(lang);
  updateLangToggle(lang);
  updateHtmlLang(lang);
  if (!skipPicker) hidePicker();
}

function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;

  // Apply all data-i18n (text content)
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // Apply all data-i18n-html (innerHTML — supports <br>, <em>, etc.)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Malayalam-specific font class
  document.body.classList.toggle('lang-ml', lang === 'ml');
  document.body.classList.toggle('lang-en', lang === 'en');
}

function updateLangToggle(lang) {
  const btn = document.getElementById('lang-toggle-btn');
  if (btn) {
    const t = translations[lang];
    btn.textContent = t['nav.lang-toggle'];
    btn.setAttribute('lang', lang === 'ml' ? 'en' : 'ml');
  }
}

function updateHtmlLang(lang) {
  document.documentElement.setAttribute('lang', lang === 'ml' ? 'ml' : 'en');
}

function hidePicker() {
  const picker = document.getElementById('lang-picker');
  if (!picker) return;
  picker.classList.add('picker-exit');
  setTimeout(() => {
    picker.style.display = 'none';
    picker.remove();
  }, 600);
}

function toggleLang() {
  const current = getStoredLang() || 'en';
  const next = current === 'en' ? 'ml' : 'en';
  setLang(next, true);
}

/* ============================================================
   INIT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const stored = getStoredLang();

  // Language picker buttons
  const pickEn = document.getElementById('pick-en');
  const pickMl = document.getElementById('pick-ml');
  if (pickEn) pickEn.addEventListener('click', () => setLang('en'));
  if (pickMl) pickMl.addEventListener('click', () => setLang('ml'));

  // Toggle button in nav
  const toggleBtn = document.getElementById('lang-toggle-btn');
  if (toggleBtn) toggleBtn.addEventListener('click', toggleLang);

  // If user already chose a language, skip picker and apply immediately
  if (stored) {
    hidePicker();
    applyTranslations(stored);
    updateLangToggle(stored);
    updateHtmlLang(stored);
  }
  // else picker is shown by default (no action needed)
});
