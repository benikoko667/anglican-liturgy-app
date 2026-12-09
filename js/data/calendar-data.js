/**
 * Calendrier liturgique & Sanctoral Africain / Congolais
 * Source officielle : Kitabu Cha Sala Kwa Watu Wote (1998, p. 299, 602-616, 743-744)
 * Église Anglicane du Congo — Diocèse de Goma
 */

export const LITURGICAL_COLORS = {
  GREEN: {
    code: 'GREEN',
    hex: '#2E7D32',
    name: { fr: 'Vert', en: 'Green', sw: 'Majani' },
    ornament: {
      fr: 'Étole verte / Kamba ya majani — Temps de croissance spirituelle',
      en: 'Green stole — Spiritual growth & Ordinary time',
      sw: 'Kamba ya majani — Wakati wa maendeleo ya roho'
    },
    rules: {
      allowAlleluia: true,
      useGloria: true,
      tone: 'festive_ordinary'
    }
  },
  PURPLE: {
    code: 'PURPLE',
    hex: '#6A1B9A',
    name: { fr: 'Violet', en: 'Purple / Violet', sw: 'Zambarau' },
    ornament: {
      fr: 'Étole violette — Temps de pénitence, vigilance et préparation',
      en: 'Purple stole — Season of penitence & watchful preparation',
      sw: 'Kamba ya zambarau — Wakati wa toba, maombi na kukesha'
    },
    rules: {
      allowAlleluia: false, // Strict suppression of Alleluia
      useGloria: false,    // Replaced by Kyrie / Litanies
      tone: 'penitential'
    }
  },
  RED: {
    code: 'RED',
    hex: '#C62828',
    name: { fr: 'Rouge', en: 'Red', sw: 'Nyekundu' },
    ornament: {
      fr: 'Étole rouge — Feu du Saint-Esprit et sang des martyrs',
      en: 'Red stole — Fire of the Holy Spirit & blood of the martyrs',
      sw: 'Kamba nyekundu — Moto wa Roho Mutakatifu na damu ya mashahidi'
    },
    rules: {
      allowAlleluia: true,
      useGloria: true,
      tone: 'holy_spirit_martyrs'
    }
  },
  WHITE_GOLD: {
    code: 'WHITE_GOLD',
    hex: '#D4AF37',
    name: { fr: 'Blanc / Or', en: 'White / Gold', sw: 'Nyeupe / Zaabu' },
    ornament: {
      fr: 'Étole blanche / dorée — Pureté, Résurrection et Fêtes Royales',
      en: 'White / Gold stole — Purity, Resurrection & Feasts of Our Lord',
      sw: 'Kamba nyeupe / ya zaabu — Utakatifu, Ufufuko na Sikukuu Kubwa'
    },
    rules: {
      allowAlleluia: true,
      useGloria: true,
      easterAcclamation: true,
      tone: 'jubilant'
    }
  }
};

export const SEASON_LABELS = {
  KUJA: { fr: 'Avent', en: 'Advent', sw: 'Majilio' },
  KUZALIWA: { fr: 'Noël', en: 'Christmas', sw: 'Kuzaliwa' },
  ONYESHO: { fr: 'Épiphanie', en: 'Epiphany', sw: 'Onyesho' },
  HATUA: { fr: 'Temps ordinaire', en: 'Ordinary Time', sw: 'Kawaida' },
  KUFUNGA: { fr: 'Carême', en: 'Lent', sw: 'Kufunga' },
  PASAKA: { fr: 'Pâques', en: 'Easter', sw: 'Pasaka' },
  PENTEKOTE: { fr: 'Pentecôte', en: 'Pentecost', sw: 'Pentekote' },
  TRINITE: { fr: 'Trinité', en: 'Trinity', sw: 'Utatu' }
};

export const AFRICAN_COMMEMORATIONS = [
  {
    month: 2,
    day: 16,
    id: 'janani_luwum',
    title: {
      fr: 'Saint Janani Luwum, Archevêque et Martyr de l\'Afrique de l\'Est (1977)',
      en: 'St. Janani Luwum, Archbishop and Martyr of East Africa (1977)',
      sw: 'Mtakatifu Janani Luwum, Askofu Mkuu na Shahidi (1977)'
    },
    color: 'RED',
    collecte: {
      fr: 'Dieu tout-puissant, qui as accordé à ton serviteur Janani de témoigner courageusement de la vérité jusqu’à la mort : affermis notre foi...',
      en: 'Almighty God, who gave your servant Janani grace to witness boldly to the truth unto death: strengthen our faith...',
      sw: 'Mungu Mwenyezi, uliyemwezesha mtumishi wako Janani kusimama imara kwa ajili ya ukweli mpaka mauti: utie nguvu imani yetu...'
    }
  },
  {
    month: 2,
    day: 21,
    id: 'saints_martyrs_africa',
    title: {
      fr: 'Tous les Saints et Martyrs d\'Afrique',
      en: 'All Saints and Martyrs of Africa',
      sw: 'Watakatifu na Mashahidi Wote wa Afrika'
    },
    color: 'RED',
    collecte: {
      fr: 'Seigneur Dieu d\'espérance, qui as semé ton Église sur le sol d\'Afrique par le sang des martyrs et le zèle des saints : garde le Congo dans ta paix...',
      en: 'Lord God of hope, who planted your Church in African soil through the blood of martyrs and faith of saints: keep Congo in your peace...',
      sw: 'Bwana Mungu wa tumaini, uliyeotesha Kanisa lako katika udongo wa Afrika kwa damu ya mashahidi: linda Kongo katika amani yako...'
    }
  },
  {
    month: 5,
    day: 30,
    id: 'apolo_kivebulaya',
    title: {
      fr: 'Saint Apolo Kivebulaya, Apôtre de l\'Est du Congo & Création de la Province (1933/1992)',
      en: 'St. Apolo Kivebulaya, Apostle of Eastern Congo & Province Inception',
      sw: 'Mtakatifu Apolo Kivebulaya, Mtume wa Mashariki ya Kongo & Sikukuu ya Jimbo'
    },
    color: 'WHITE_GOLD',
    collecte: {
      fr: 'Dieu de notre salut, qui as envoyé ton serviteur Apolo proclamer l\'Évangile dans les forêts et collines de l\'Ituri et du Nord-Kivu...',
      en: 'God of our salvation, who sent your servant Apolo to proclaim the Gospel in the forests and hills of Ituri and North Kivu...',
      sw: 'Mungu wa wokovu wetu, uliyemtuma mtumishi wako Apolo kuhubiri Injili katika misitu na milima ya Ituri na Kivu ya Kaskazini...'
    }
  },
  {
    month: 6,
    day: 3,
    id: 'martyrs_uganda',
    title: {
      fr: 'Les Martyrs de l\'Ouganda (1886)',
      en: 'The Martyrs of Uganda (1886)',
      sw: 'Mashahidi wa Uganda (1886)'
    },
    color: 'RED',
    collecte: {
      fr: 'O Dieu qui as fortifié les jeunes martyrs d\'Ouganda pour qu\'ils confessent le nom de Jésus devant les rois de ce monde...',
      en: 'O God, who gave courage to the young martyrs of Uganda to confess the name of Jesus before the rulers of this earth...',
      sw: 'Ee Mungu uliyewapa nguvu vijana mashahidi wa Uganda kumkiri Bwana Yesu mbele ya wafalme wa ulimwengu huu...'
    }
  }
];

export const CANTICLES_ROTATION = {
  1: { // Lundi
    name: { fr: 'Venite, Exultemus Domino (Psaume 95)', en: 'Venite (Psalm 95)', sw: 'Wimbo wa Venite (Zaburi 95)' },
    text: {
      fr: 'Venez, chantons avec allégresse à l’Éternel ! Poussons des cris de joie vers le rocher de notre salut...',
      en: 'O come, let us sing unto the Lord; let us heartily rejoice in the strength of our salvation...',
      sw: 'Njoni, tumwimbie Bwana kwa furaha, tumshangilie Mwamba wa wokovu wetu. Tuingie mbele zake kwa kushukuru...'
    }
  },
  2: { // Mardi
    name: { fr: 'Magnificat (Cantique de Marie)', en: 'Magnificat (Song of Mary)', sw: 'Wimbo wa Maria (Magnificat)' },
    text: {
      fr: 'Mon âme exalte le Seigneur, et mon esprit se réjouit en Dieu mon Sauveur, parce qu’il a jeté les yeux sur la bassesse de sa servante...',
      en: 'My soul doth magnify the Lord, and my spirit hath rejoiced in God my Saviour. For he hath regarded the lowliness of his handmaiden...',
      sw: 'Roho yangu inamtukuza Bwana, na roho yangu inamfurahia Mungu Mwokozi wangu. Kwa kuwa ametazama hali ya chini ya mtumishi wake...'
    }
  },
  3: { // Mercredi
    name: { fr: 'Benedicite, Omnia Opera (Cantique des Créatures)', en: 'Benedicite, Omnia Opera', sw: 'Wimbo wa Viumbe Vyote (Benedicite)' },
    text: {
      fr: 'Bénissez le Seigneur, vous toutes ses œuvres, louez-le et célébrez-le à jamais ! Vous les cieux et les eaux, bénissez le Seigneur !',
      en: 'O all ye works of the Lord, bless ye the Lord; praise him and magnify him for ever. O ye heavens and waters, bless the Lord!',
      sw: 'Enyi kazi zote za Bwana, mhimidini Bwana; msifuni na kumtukuza milele. Enyi mbingu na vilindi vya maji, mhimidini Bwana!'
    }
  },
  4: { // Jeudi
    name: { fr: 'Ufufuko (Cantique de la Résurrection)', en: 'Song of the Resurrection', sw: 'Wimbo wa Ufufuko (1 Kor 15)' },
    text: {
      fr: 'Christ notre Pâque a été immolé pour nous : célébrons donc la fête avec les pains sans levain de la pureté et de la vérité !',
      en: 'Christ our Passover has been sacrificed for us; therefore let us keep the feast not with old leaven, but with sincerity and truth.',
      sw: 'Kristo Pasaka yetu amekwisha kutolewa kuwa sadaka: kwa hiyo tusherehekee sikukuu yetu kwa mikate isiyotiwa chachu, ya unyofu na ya kweli.'
    }
  },
  5: { // Vendredi
    name: { fr: 'Cantique de la Croix et du Saint-Esprit', en: 'Song of the Spirit & the Cross', sw: 'Wimbo wa Roho Mutakatifu na Msalaba' },
    text: {
      fr: 'Dieu a tellement aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle.',
      en: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
      sw: 'Kwa maana jinsi hii Mungu aliupenda ulimwengu, hata akamtoa Mwanawe wa pekee, ili kila mtu amwaminiye asipotee, bali awe na uzima wa milele.'
    }
  },
  6: { // Samedi
    name: { fr: 'Te Deum Laudamus (À toi, Dieu, notre louange)', en: 'Te Deum Laudamus', sw: 'Wimbo wa Te Deum (Tunakusifu Ee Mungu)' },
    text: {
      fr: 'Nous te louons, ô Dieu ! Nous te reconnaissons pour le Seigneur. Toute la terre se prosterne devant toi, Père éternel !',
      en: 'We praise thee, O God: we acknowledge thee to be the Lord. All the earth doth worship thee, the Father everlasting!',
      sw: 'Tunakusifu Ee Mungu, tunakukiri wewe kuwa Bwana. Dunia yote inakuabudu wewe, Baba wa milele! Malaika wote na Makerubi wanakulilia: Mtakatifu, Mtakatifu, Mtakatifu!'
    }
  },
  0: { // Dimanche
    name: { fr: 'Jubilate Deo (Psaume 100)', en: 'Jubilate Deo (Psalm 100)', sw: 'Wimbo wa Jubilate (Zaburi 100)' },
    text: {
      fr: 'Poussez vers l’Éternel des cris de joie, vous tous, habitants de la terre ! Servez l’Éternel avec joie, venez avec allégresse en sa présence !',
      en: 'O be joyful in the Lord, all ye lands: serve the Lord with gladness, and come before his presence with a song!',
      sw: 'Mshangilieni Bwana, nchi yote! Mtumikieni Bwana kwa furaha; njoni mbele zake kwa kuimba!'
    }
  }
};

/**
 * Construit une lecture localisée (référence + français, anglais, swahili).
 * Les extraits ci-dessous sont rédigés pour l'aperçu : ils sont marqués
 * « provisoires » et seront remplacés par les textes officiels des livres
 * FR/EN fournis en v2. Voir docs/TRANSLATION_POLICY.md.
 */
const v = (ref, fr, en, sw, provenance = 'provisoire') => ({ ref, fr, en, sw, provenance });

/**
 * Lectionnaire triennal pour la Sainte Cène — années A, B et C.
 * Chaque cycle est indexé par saison liturgique (codes du moteur liturgique).
 * L'Épiphanie (ONYESHO) utilise les lectures du temps de Noël (KUZALIWA).
 * Références inspirées du Revised Common Lectionary / Book of Common Prayer.
 */
export const LECTIONARY_READINGS = {
  cycles: {
    A: {
      HATUA: {
        ot: v('Exode 12:1-14', 'Le Seigneur dit à Moïse et à Aaron : « Ce mois-ci sera pour vous le commencement des mois. »', 'The Lord said to Moses and Aaron: “This month shall mark for you the beginning of months.”', 'Bwana akamwambia Musa na Haruni: “Mwezi huu utakuwa mwanzo wa miezi yenu.”'),
        psalm: v('Psaume 149', 'Louez le Seigneur ! Chantez au Seigneur un cantique nouveau.', 'Praise the Lord! Sing to the Lord a new song.', 'Msifuni Bwana! Mwimbieni Bwana wimbo mpya.'),
        epistle: v('Romains 13:8-14', 'Ne devez rien à personne, sinon de vous aimer les uns les autres.', 'Owe no one anything, except to love one another.', 'Msidene mtu kitu chochote, ila kumpenda mwingine.'),
        gospel: v('Matthieu 18:15-20', 'Si ton frère pèche, va et reprends-le entre toi et lui seul.', 'If your brother sins against you, go and tell him his fault, between you and him alone.', 'Ndugu yako akikosa, nenda ukamwonya kati yako na yeye peke yenu.'),
        verseOfDay: v('Matthieu 18:20', 'Là où deux ou trois sont assemblés en mon nom, je suis là, au milieu d’eux.', 'Where two or three are gathered in my name, I am there among them.', 'Penye wawili au watatu wakusanyika kwa jina langu, mimi nipo kati yao.')
      },
      KUJA: {
        ot: v('Ésaïe 2:1-5', 'Il arrivera, dans la suite des temps, que la maison du Seigneur sera fondée sur le sommet des montagnes.', 'In days to come the house of the Lord shall be established as the highest of the mountains.', 'Siku za mbele nyumba ya Bwana itasimama juu ya milima yote.'),
        psalm: v('Psaume 122', 'Je me suis réjoui de ce qu’on m’a dit : Nous irons à la maison du Seigneur.', 'I was glad when they said to me, “Let us go to the house of the Lord.”', 'Nalifurahi waliponiambia: “Twende nyumbani kwa Bwana.”'),
        epistle: v('Romains 13:11-14', 'L’heure est déjà venue de vous réveiller du sommeil.', 'It is now the moment for you to wake from sleep.', 'Sasa ni wakati wa kuamka usingizini.'),
        gospel: v('Matthieu 24:36-44', 'Veillez donc, puisque vous ne savez ni le jour ni l’heure.', 'Keep awake therefore, for you do not know on what day your Lord is coming.', 'Kesheni basi, kwa kuwa hamjui siku wala saa.'),
        verseOfDay: v('Matthieu 24:42', 'Veillez donc, car vous ne savez pas à quelle heure votre Seigneur viendra.', 'Keep awake, for you do not know at what hour your Lord is coming.', 'Kesheni, kwa kuwa hamjui saa atakayokuja Bwana wenu.')
      },
      KUZALIWA: {
        ot: v('Ésaïe 60:1-6', 'Lève-toi, brille, car ta lumière est venue !', 'Arise, shine; for your light has come!', 'Inuka, uangaze, kwa maana nuru yako imekuja!'),
        psalm: v('Psaume 72', 'Ô Dieu, donne au roi tes jugements, et ta justice au fils du roi.', 'Give the king your justice, O God, and your righteousness to a king’s son.', 'Ee Mungu, mpe mfalme hukumu zako, na haki yako kwa mwana wa mfalme.'),
        epistle: v('Éphésiens 3:1-12', 'C’est par la foi que nous avons accès auprès de Dieu.', 'In him we have access to God through faith.', 'Katika yeye tuna njia ya kumfikia Mungu kwa imani.'),
        gospel: v('Matthieu 2:1-12', 'Des mages vinrent d’Orient à Jérusalem, disant : Où est le roi des Juifs ?', 'Magi came from the east to Jerusalem, asking: Where is the king of the Jews?', 'Wanahemu walikuja mashariki kwenda Yerusalemu, wakauliza: Yuko wapi mfalme wa Wayahudi?'),
        verseOfDay: v('Ésaïe 60:3', 'Les nations marcheront vers ta lumière, et les rois vers la clarté de ton lever.', 'Nations shall come to your light, and kings to the brightness of your rising.', 'Mataifa yatakuja kwenye nuru yako, na wafalme kwenye mwanga wa kuchomoza kwako.')
      },
      KUFUNGA: {
        ot: v('Genèse 12:1-4', 'Le Seigneur dit à Abram : Va, quitte ton pays, ta parenté et la maison de ton père.', 'The Lord said to Abram: “Go from your country and your kindred and your father’s house.”', 'Bwana akamwambia Abramu: “Tokeni katika nchi yenu, jamii yenu na nyumba ya baba yenu.”'),
        psalm: v('Psaume 121', 'Je lève mes yeux vers les montagnes : d’où me viendra le secours ?', 'I lift up my eyes to the hills; where does my help come from?', 'Nainua macho yangu kuelekea milima: msaada wangu utoka wapi?'),
        epistle: v('Romains 4:13-25', 'La promesse faite à Abraham lui a été faite par la foi.', 'The promise to Abraham came through faith.', 'Ahadi kwa Ibrahimu ilikuja kwa imani.'),
        gospel: v('Matthieu 17:1-9', 'Jésus prit Pierre, Jacques et Jean, et les mena sur une haute montagne.', 'Jesus took Peter, James and John and led them up a high mountain.', 'Yesu akamchukua Petro, Yakobo na Yohane, akawapeleka mlima mrefu.'),
        verseOfDay: v('Genèse 12:1', 'Va, quitte ton pays, et je te montrerai la terre que je te donnerai.', 'Go from your country and I will show you the land that I will give you.', 'Tokeni katika nchi yenu, nami nitakuonyesha nchi nitakayokupa.')
      },
      PASAKA: {
        ot: v('Actes 1:1-11', 'Vous recevrez une puissance, le Saint-Esprit survenant sur vous.', 'You will receive power when the Holy Spirit has come upon you.', 'Mtakapokea nguvu, Roho Mtakatifu atakapowashukia.'),
        psalm: v('Psaume 47', 'Frappez des mains, vous tous les peuples ! Poussez des cris de joie vers Dieu !', 'Clap your hands, all you peoples; shout to God with loud songs of joy.', 'Pigani makofi, enyi mataifa yote; mshangilieni Mungu kwa sauti kuu.'),
        epistle: v('Éphésiens 1:15-23', 'Le Père a placé toutes choses sous les pieds du Christ.', 'The Father put all things under Christ’s feet.', 'Baba aliweka vitu vyote chini ya miguu ya Kristo.'),
        gospel: v('Luc 24:44-53', 'Il les conduisit jusqu’à Béthanie, puis il leva les mains et les bénit.', 'He led them out as far as Bethany, and lifting up his hands he blessed them.', 'Aliwatoa hadi Bethania, akainua mikono yake na kuwabariki.'),
        verseOfDay: v('Psaume 47:6', 'Chantez à Dieu, chantez ! Chantez à notre roi, chantez !', 'Sing praises to God, sing praises! Sing praises to our King, sing praises!', 'Mwimbieni Mungu, mwimbieni! Mwimbieni Mfalme wetu, mwimbieni!')
      },
      PENTEKOTE: {
        ot: v('Actes 2:1-21', 'Tous furent remplis du Saint-Esprit et se mirent à parler en d’autres langues.', 'All were filled with the Holy Spirit and began to speak in other languages.', 'Wote wajaa Roho Mtakatifu wakaanza kusema kwa lugha nyingine.'),
        psalm: v('Psaume 104', 'Envoie ton Esprit, et ils seront créés ; tu renouvelleras la face de la terre.', 'Send forth your Spirit, and they shall be created; you renew the face of the earth.', 'Tuma Roho wako, nao wataumbwa; unayarudisha uso wa dunia.'),
        epistle: v('Romains 8:14-17', 'Tous ceux qui sont conduits par l’Esprit de Dieu sont fils de Dieu.', 'All who are led by the Spirit of God are children of God.', 'Wote wanaoongozwa na Roho wa Mungu ni wana wa Mungu.'),
        gospel: v('Jean 14:8-17', 'Je prierai le Père, et il vous donnera un autre Consolateur.', 'I will ask the Father, and he will give you another Advocate.', 'Nitamwomba Baba, naye atawapa Mfariji mwingine.'),
        verseOfDay: v('Jean 14:16', 'Je prierai le Père, et il vous donnera un autre Consolateur pour être avec vous à jamais.', 'I will ask the Father, and he will give you another Advocate to be with you forever.', 'Nitamwomba Baba, naye atawapa Mfariji mwingine awe nanyi milele.')
      },
      TRINITE: {
        ot: v('Exode 3:1-15', 'Je suis celui qui suis. Tu diras aux enfants d’Israël : Je suis m’a envoyé vers vous.', 'I AM WHO I AM. Say to the Israelites: I AM has sent me to you.', 'Mimi NDIMI. Waambie wana wa Israeli: NDIMI amenituma kwenu.'),
        psalm: v('Psaume 99', 'Le Seigneur règne ; que les peuples tremblent !', 'The Lord reigns; let the peoples tremble!', 'Bwana hutawala; mataifa na yatetemee!'),
        epistle: v('Romains 8:12-17', 'Nous sommes héritiers de Dieu, et cohéritiers avec le Christ.', 'We are heirs of God and joint heirs with Christ.', 'Sisi ni warithi wa Mungu, na warithi pamoja na Kristo.'),
        gospel: v('Jean 3:1-17', 'Dieu a tant aimé le monde qu’il a donné son Fils unique.', 'God so loved the world that he gave his only Son.', 'Mungu aliupenda ulimwengu hata akamtoa Mwanawe wa pekee.'),
        verseOfDay: v('Jean 3:16', 'Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ait la vie éternelle.', 'God so loved the world that he gave his only Son, so that everyone who believes in him may have eternal life.', 'Mungu aliupenda ulimwengu hata akamtoa Mwanawe wa pekee, ili kila amwaminaye awe na uzima wa milele.')
      }
    },

    B: {
      HATUA: {
        ot: v('Proverbes 22:1-2,8-9,19-23', 'Une bonne réputation vaut mieux qu’un grand trésor.', 'A good name is more desirable than great riches.', 'Jina zuri linafaa zaidi ya mali nyingi.'),
        psalm: v('Psaume 19', 'Les cieux racontent la gloire de Dieu, et le firmament annonce l’œuvre de ses mains.', 'The heavens declare the glory of God; the skies proclaim the work of his hands.', 'Mbingu zinatangaza utukufu wa Mungu, na anga linatoa kazi ya mikono yake.'),
        epistle: v('Jacques 2:1-10,13-17', 'La foi sans œuvres est morte.', 'Faith without works is dead.', 'Imani bila matendo imekufa.'),
        gospel: v('Marc 7:24-37', 'Jésus dit à l’oreille du sourd : Ephphatha, c’est-à-dire : Ouvre-toi.', 'Jesus said to the deaf man: Ephphatha, that is, Be opened.', 'Yesu akamwambia mtu aliyesikia vibaya: Efatha, maana yake, Funguka.'),
        verseOfDay: v('Marc 7:35', 'Aussitôt ses oreilles s’ouvrirent, et sa langue se délia.', 'Immediately his ears were opened and his tongue was freed.', 'Mara moja masikio yake yakafunguka, na ulimi wake ukafunguliwa.')
      },
      KUJA: {
        ot: v('Ésaïe 63:19b–64:3', 'Oh ! si tu déchirais les cieux et si tu descendais !', 'O that you would tear open the heavens and come down!', 'Ee, kama ungetararua mbingu na kushuka!'),
        psalm: v('Psaume 80', 'Ô Dieu des armées, ramène-nous ; fais briller ta face, et nous serons sauvés.', 'Restore us, O God of hosts; let your face shine, that we may be saved.', 'Ee Mungu wa majeshi, uturudishe; uso wako uangaze, nasi tuokoke.'),
        epistle: v('1 Corinthiens 1:3-9', 'Vous n’êtes en retard d’aucun don spirituel.', 'You are not lacking in any spiritual gift.', 'Hamna upungufu katika karama yoyote ya kiroho.'),
        gospel: v('Marc 13:24-37', 'Veillez donc, car vous ne savez pas quand le maître de la maison viendra.', 'Keep awake, for you do not know when the owner of the house will come.', 'Kesheni, kwa kuwa hamjui atakapokuja bwana wa nyumba.'),
        verseOfDay: v('Marc 13:37', 'Ce que je vous dis, je le dis à tous : Veillez !', 'What I say to you I say to all: Keep awake!', 'Ninachowaambia ninyi, nawaambia wote: Kesheni!')
      },
      KUZALIWA: {
        ot: v('Ésaïe 61:10–62:3', 'Je me réjouirai grandement dans le Seigneur, mon âme tressaillira en mon Dieu.', 'I will greatly rejoice in the Lord; my whole being shall exult in my God.', 'Nitashangilia sana katika Bwana, roho yangu italakia katika Mungu wangu.'),
        psalm: v('Psaume 148', 'Louez le Seigneur depuis les cieux, louez-le dans les lieux très hauts !', 'Praise the Lord from the heavens; praise him in the heights!', 'Msifuni Bwana kutoka mbinguni; msifuni juu sana!'),
        epistle: v('Galates 4:4-7', 'Dieu a envoyé son Fils, né d’une femme, né sous la loi.', 'God sent his Son, born of a woman, born under the law.', 'Mungu alimtuma Mwanawe, aliyezaliwa na mwanamke, aliyezaliwa chini ya sheria.'),
        gospel: v('Luc 2:22-40', 'Siméon prit l’enfant dans ses bras et bénit Dieu.', 'Simeon took the child in his arms and blessed God.', 'Simeoni akamchukua mtoto mikononi mwake na kumbariki Mungu.'),
        verseOfDay: v('Luc 2:32', 'Une lumière pour éclairer les nations et la gloire de ton peuple Israël.', 'A light to enlighten the nations and the glory of your people Israel.', 'Nuru ya kuwaangazia mataifa na utukufu wa watu wako Israeli.')
      },
      KUFUNGA: {
        ot: v('Genèse 17:1-7,15-16', 'Je suis Dieu Tout-Puissant ; marche devant moi et sois parfait.', 'I am God Almighty; walk before me and be blameless.', 'Mimi ni Mungu Mwenyezi; tembea mbele yangu uwe mkamilifu.'),
        psalm: v('Psaume 22', 'Mon Dieu, mon Dieu, pourquoi m’as-tu abandonné ?', 'My God, my God, why have you forsaken me?', 'Mungu wangu, Mungu wangu, kwanini umeniacha?'),
        epistle: v('Romains 5:1-11', 'Justifiés par la foi, nous avons la paix avec Dieu.', 'Justified by faith, we have peace with God.', 'Tukiwa tumefanywa wenye haki kwa imani, tunayo amani na Mungu.'),
        gospel: v('Marc 8:31-38', 'Il leur enseignait que le Fils de l’homme devait souffrir beaucoup.', 'He taught them that the Son of Man must undergo great suffering.', 'Aliwafundisha kwamba Mwana wa Adamu lazima ateswe sana.'),
        verseOfDay: v('Marc 8:35', 'Quiconque veut sauver sa vie la perdra, mais quiconque perd sa vie pour moi la sauvera.', 'Whoever wants to save their life will lose it, but whoever loses their life for me will save it.', 'Anayetaka kuokoa maisha yake atayapoteza, lakini anayeyapoteza kwa ajili yangu atayaokoa.')
      },
      PASAKA: {
        ot: v('Actes 1:15-26', 'Il faut que l’un d’entre nous devienne témoin de sa résurrection avec nous.', 'One of these must become a witness with us of his resurrection.', 'Mmoja wao anapaswa kuwa shahidi wa ufufuko wake pamoja nasi.'),
        psalm: v('Psaume 113', 'Louez le Seigneur ! Louez, serviteurs du Seigneur !', 'Praise the Lord! Praise, O servants of the Lord!', 'Haleluya! Msifuni, enyi watumishi wa Bwana!'),
        epistle: v('1 Jean 5:9-13', 'Celui qui croit au Fils de Dieu a la vie éternelle.', 'Whoever believes in the Son of God has eternal life.', 'Anayemwamini Mwana wa Mungu ana uzima wa milele.'),
        gospel: v('Jean 17:6-19', 'J’ai manifesté ton nom aux hommes que tu m’as donnés.', 'I have made your name known to those whom you gave me.', 'Nimeudhihirisha jina lako kwa wale ulionipa.'),
        verseOfDay: v('1 Jean 5:11', 'Dieu nous a donné la vie éternelle, et cette vie est dans son Fils.', 'God gave us eternal life, and this life is in his Son.', 'Mungu alitupa uzima wa milele, na uzima huu uko katika Mwanawe.')
      },
      PENTEKOTE: {
        ot: v('Actes 2:1-21', 'Un vent violent vint du ciel et remplit toute la maison.', 'A violent wind came from heaven and filled the whole house.', 'Upepo mkali ulikuja kutoka mbinguni na kujaza nyumba yote.'),
        psalm: v('Psaume 104', 'Que ma louange soit agréable devant lui, car je me réjouis dans le Seigneur.', 'Let my praise be pleasant before him, for I rejoice in the Lord.', 'Sifu yangu iwe ya kupendeza mbele yake, kwa kuwa nafurahi katika Bwana.'),
        epistle: v('1 Corinthiens 12:3b-13', 'Il y a diversité de dons, mais c’est le même Esprit.', 'There are varieties of gifts, but it is the same Spirit.', 'Kuna karama mbalimbali, lakini ni Roho yuleyule.'),
        gospel: v('Jean 20:19-23', 'Soufflez sur eux et dites-leur : Recevez le Saint-Esprit.', 'Breathe on them and say to them: Receive the Holy Spirit.', 'Wakafukizia na kuwaambia: Pokeni Roho Mtakatifu.'),
        verseOfDay: v('1 Corinthiens 12:4', 'Il y a diversité de dons, mais c’est le même Esprit qui les distribue.', 'There are varieties of gifts, but the same Spirit distributes them.', 'Kuna karama mbalimbali, lakini Roho yuleyule huzigawa.')
      },
      TRINITE: {
        ot: v('Deutéronome 4:32-40', 'Le Seigneur est Dieu là-haut dans les cieux et ici-bas sur la terre.', 'The Lord is God in heaven above and on the earth below.', 'Bwana ni Mungu mbinguni juu na duniani chini.'),
        psalm: v('Psaume 33', 'Par la parole du Seigneur les cieux ont été faits.', 'By the word of the Lord the heavens were made.', 'Kwa neno la Bwana mbingu zilifanywa.'),
        epistle: v('2 Corinthiens 13:5-14', 'La grâce du Seigneur Jésus-Christ, l’amour de Dieu et la communion du Saint-Esprit.', 'The grace of the Lord Jesus Christ, the love of God, and the communion of the Holy Spirit.', 'Neema ya Bwana Yesu Kristo, upendo wa Mungu, na ushirika wa Roho Mtakatifu.'),
        gospel: v('Matthieu 28:16-20', 'Allez donc, faites des disciples de toutes les nations.', 'Go therefore and make disciples of all nations.', 'Nendeni mkawafanye wanafunzi mataifa yote.'),
        verseOfDay: v('Matthieu 28:19-20', 'Baptisez-les au nom du Père, du Fils et du Saint-Esprit ; et voici, je suis avec vous tous les jours.', 'Baptize them in the name of the Father and of the Son and of the Holy Spirit; and see, I am with you always.', 'Wabatize kwa jina la Baba, la Mwana na la Roho Mtakatifu; na tazama, mimi nipo nanyi kila siku.')
      }
    },

    C: {
      HATUA: {
        ot: v('Amos 8:4-7', 'Écoutez ceci, vous qui dévorez l’indigent et qui faites disparaître les pauvres du pays.', 'Hear this, you who trample the needy and do away with the poor of the land.', 'Sikilizeni hili, ninyi mnaotaka kuwameza maskini na kuwafutilia mbali wanyonge nchini.'),
        psalm: v('Psaume 113', 'Louez l’Éternel ! Louez, serviteurs de l’Éternel !', 'Praise the Lord! Praise, O servants of the Lord!', 'Haleluya! Msifuni, enyi watumishi wa Bwana!'),
        epistle: v('1 Timothée 2:1-7', 'J’exhorte donc, avant toutes choses, à faire des prières pour tous les hommes.', 'First of all, then, I urge that supplications, prayers, intercessions be made for everyone.', 'Basi, kabla ya mambo yote, naagiza maombi na dua na sala zifanyike kwa ajili ya watu wote.'),
        gospel: v('Luc 16:1-13', 'Jésus disait aussi à ses disciples : Un homme riche avait un intendant.', 'Jesus said to the disciples: There was a rich man who had a manager.', 'Yesu aliwaambia wanafunzi wake: Palikuwa na tajiri mmoja aliyekuwa na msimamizi.'),
        verseOfDay: v('Matthieu 6:33', 'Recherchez d’abord le Royaume de Dieu et sa justice, et toutes ces choses vous seront données en plus.', 'Seek first the kingdom of God and his righteousness, and all these things will be added to you.', 'Bali utafuteni kwanza ufalme wake na haki yake, na hayo yote mtazidishiwa.')
      },
      KUJA: {
        ot: v('Jérémie 33:14-16', 'Voici que viennent des jours où je ferai lever à David un rejeton juste.', 'The days are surely coming when I will raise up for David a righteous Branch.', 'Siku zinakuja nitakapomwikilia Daudi tawi la haki.'),
        psalm: v('Psaume 25', 'À toi, Seigneur, j’élève mon âme.', 'To you, O Lord, I lift up my soul.', 'Kwako, Bwana, nainua roho yangu.'),
        epistle: v('1 Thessaloniciens 3:12–4:2', 'Que le Seigneur fasse abonder votre amour les uns envers les autres.', 'May the Lord make your love abound for one another.', 'Bwana na aongeze upendo wenu kwa kila mmoja.'),
        gospel: v('Luc 21:25-36', 'Il y aura des signes dans le soleil, la lune et les étoiles.', 'There will be signs in the sun, the moon, and the stars.', 'Kutakuwa na ishara katika jua, mwezi na nyota.'),
        verseOfDay: v('Luc 21:28', 'Quand ces choses commenceront à arriver, redressez-vous et levez la tête.', 'When these things begin to take place, stand up and raise your heads.', 'Mambo haya yatakapoanza kutokea, simameni na kuinua vichwa venu.')
      },
      KUZALIWA: {
        ot: v('1 Samuel 2:18-20,26', 'Le petit Samuel servait le Seigneur devant Éli.', 'The boy Samuel was ministering to the Lord under Eli.', 'Kijana Samweli alikuwa akimtumikia Bwana mbele ya Eli.'),
        psalm: v('Psaume 148', 'Louez le Seigneur, tous ses anges ; louez-le, toute son armée.', 'Praise the Lord, all his angels; praise him, all his host.', 'Msifuni Bwana, enyi malaika wake wote; msifuni, jeshi lake lote.'),
        epistle: v('Colossiens 3:12-17', 'Revêtez-vous de compassion, de bonté, d’humilité.', 'Clothe yourselves with compassion, kindness, humility.', 'Vikeni huruma, wema na unyenyekevu.'),
        gospel: v('Luc 2:41-52', 'Après trois jours, ils le trouvèrent dans le temple, assis au milieu des docteurs.', 'After three days they found him in the temple, sitting among the teachers.', 'Baada ya siku tatu wakamkuta hekaluni, ameketi kati ya walimu.'),
        verseOfDay: v('Luc 2:52', 'Jésus croissait en sagesse, en stature et en grâce devant Dieu et devant les hommes.', 'Jesus increased in wisdom and in years, and in divine and human favor.', 'Yesu alikua katika hekima, umri na neema mbele ya Mungu na ya watu.')
      },
      KUFUNGA: {
        ot: v('Deutéronome 26:1-11', 'Je viens d’amener les prémices des fruits du sol que tu m’as donnés.', 'I have brought the firstfruits of the soil that you, O Lord, have given me.', 'Nimeleta matunda ya kwanza ya ardhi uliyonipa, Bwana.'),
        psalm: v('Psaume 91', 'Celui qui habite dans le refuge du Très-Haut demeure à l’ombre du Tout-Puissant.', 'Whoever dwells in the shelter of the Most High abides in the shadow of the Almighty.', 'Anayekaa katika kimbilio la Aliye Juu, hukaa kivulini cha Mwenyezi.'),
        epistle: v('Romains 10:8b-13', 'La parole est près de toi, dans ta bouche et dans ton cœur.', 'The word is near you, on your lips and in your heart.', 'Neno liko karibu nawe, midomoni mwako na moyoni mwako.'),
        gospel: v('Luc 4:1-13', 'Jésus, rempli du Saint-Esprit, fut conduit par l’Esprit dans le désert.', 'Jesus, full of the Holy Spirit, was led by the Spirit in the wilderness.', 'Yesu, aliyejaa Roho Mtakatifu, aliongozwa na Roho jangwani.'),
        verseOfDay: v('Deutéronome 8:3', 'L’homme ne vit pas seulement de pain, mais de toute parole qui sort de la bouche de Dieu.', 'One does not live by bread alone, but by every word that comes from the mouth of God.', 'Mtu haishi kwa mkate tu, bali kwa kila neno linalotoka kinywani mwa Mungu.')
      },
      PASAKA: {
        ot: v('Actes 9:1-6', 'Saul, Saul, pourquoi me persécutes-tu ?', 'Saul, Saul, why do you persecute me?', 'Saulo, Saulo, kwanini unaniudhi?'),
        psalm: v('Psaume 30', 'Tu as changé mon deuil en danse, tu as déchiré mon sac et tu m’as ceint de joie.', 'You have turned my mourning into dancing; you have loosed my sackcloth and girded me with gladness.', 'Umegeuza maombolezo yangu kuwa ngoma, ukanivika furaha.'),
        epistle: v('Apocalypse 5:11-14', 'L’Agneau qui a été immolé est digne de recevoir la puissance.', 'The Lamb that was slaughtered is worthy to receive power.', 'Mwana-Kondoo aliyechinjwa anastahili kupokea nguvu.'),
        gospel: v('Jean 21:1-19', 'Jésus leur dit : Jetez le filet du côté droit du bateau.', 'Jesus said to them: Cast the net on the right side of the boat.', 'Yesu akawaambia: Tupeni wavu upande wa kulia wa chombo.'),
        verseOfDay: v('Apocalypse 5:12', 'L’Agneau immolé est digne de recevoir la puissance, la richesse, la sagesse et la force.', 'The slaughtered Lamb is worthy to receive power and wealth and wisdom and might.', 'Mwana-Kondoo aliyechinjwa anastahili nguvu, mali, hekima na uwezo.')
      },
      PENTEKOTE: {
        ot: v('Actes 2:1-21', 'Ils étaient tous ensemble au même endroit quand le Saint-Esprit descendit sur eux.', 'They were all together in one place when the Holy Spirit descended on them.', 'Walikuwa wote pamoja mahali pamoja Roho Mtakatifu alipowashukia.'),
        psalm: v('Psaume 104', 'Ô Seigneur, que tes œuvres sont nombreuses ! Tu les as toutes faites avec sagesse.', 'O Lord, how manifold are your works! In wisdom you have made them all.', 'Ee Bwana, kazi zako ni nyingi! Umefanya zote kwa hekima.'),
        epistle: v('Romains 8:22-27', 'L’Esprit lui-même intercède pour nous par des soupirs inexprimables.', 'The Spirit himself intercedes for us with sighs too deep for words.', 'Roho mwenyewe anatuombea kwa maugufu yasiyoelezeka.'),
        gospel: v('Jean 15:26-27 ; 16:4b-15', 'Quand viendra le Consolateur, il vous conduira dans toute la vérité.', 'When the Advocate comes, he will guide you into all truth.', 'Mfariji atakapokuja, atakuongoza katika ukweli wote.'),
        verseOfDay: v('Jean 16:13', 'Quand l’Esprit de vérité viendra, il vous conduira dans toute la vérité.', 'When the Spirit of truth comes, he will guide you into all truth.', 'Roho wa ukweli atakapokuja, atakuongoza katika ukweli wote.')
      },
      TRINITE: {
        ot: v('Proverbes 8:22-31', 'La Sagesse fut formée avant toute chose, dès le commencement.', 'Wisdom was created before all things, from the beginning.', 'Hekima iliundwa kabla ya vitu vyote, tangu mwanzo.'),
        psalm: v('Psaume 8', 'Ô Seigneur, notre Seigneur, que ta majesté est grande sur toute la terre !', 'O Lord, our Sovereign, how majestic is your name in all the earth!', 'Ee Bwana, Bwana wetu, jina lako ni kuu duniani kote!'),
        epistle: v('Romains 5:1-5', 'L’espoir ne déçoit pas, parce que l’amour de Dieu a été répandu dans nos cœurs.', 'Hope does not disappoint, because God’s love has been poured into our hearts.', 'Tumaini halikatishi, kwa kuwa upendo wa Mungu umemwagika moyoni mwetu.'),
        gospel: v('Jean 16:12-15', 'L’Esprit de vérité vous conduira dans toute la vérité.', 'The Spirit of truth will guide you into all truth.', 'Roho wa ukweli atakuongoza katika ukweli wote.'),
        verseOfDay: v('Romains 5:5', 'L’espoir ne déçoit pas, parce que l’amour de Dieu a été répandu dans nos cœurs par le Saint-Esprit.', 'Hope does not disappoint, because God’s love has been poured into our hearts through the Holy Spirit.', 'Tumaini halikatishi, kwa kuwa upendo wa Mungu umemwagika moyoni mwetu kupitia Roho Mtakatifu.')
      }
    }
  }
};

/**
 * Retourne la lecture du jour : cycle triennal (A/B/C) + saison liturgique.
 * Tombe sur le temps ordinaire du cycle A si les données sont incomplètes.
 */
export function getLectionaryReading(dayInfo) {
  const cycles = LECTIONARY_READINGS.cycles;
  const cycle = cycles[dayInfo?.yearCycle] ? dayInfo.yearCycle : 'A';
  const season = dayInfo?.seasonCode === 'ONYESHO' ? 'KUZALIWA' : (dayInfo?.seasonCode || 'HATUA');
  const bySeason = cycles[cycle];
  return bySeason[season] || bySeason.HATUA || cycles.A.HATUA;
}
