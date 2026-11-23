/**
 * Prières Quotidiennes : Office du Matin, Office du Soir et Litanies Nationales
 * Sources : Kitabu Cha Sala Kwa Watu Wote (1998, p. 110-171) & Culte Bilingue (2022)
 * Diocèse de Goma
 */

export const DAILY_OFFICES = {
  morning: {
    id: 'office_morning',
    title: {
      fr: 'Prière du Matin (Matutinale)',
      en: 'Morning Prayer (Matins)',
      sw: 'Sala ya Asubui ya Kila Siku'
    },
    sections: [
      {
        id: 'dom_invitatory',
        title: { fr: 'Ouverture des Lèvres', en: 'Invitatory', sw: 'Kufungua Midomo' },
        posture: 'STAND',
        dialogue: [
          { speaker: 'LEADER', fr: 'Seigneur, ouvre nos lèvres !', en: 'O Lord, open thou our lips!', sw: 'Ee Bwana, uyafungue midomo yetu!' },
          { speaker: 'PEOPLE', isResponse: true, fr: 'Et notre bouche publiera ta louange !', en: 'And our mouth shall shew forth thy praise!', sw: 'Na kinywa chetu kitanena sifa zako!' },
          { speaker: 'LEADER', fr: 'Gloire au Père, au Fils et au Saint-Esprit !', en: 'Glory be to the Father, and to the Son, and to the Holy Ghost!', sw: 'Utukufu una Baba, na Mwana, na Roho Mtakatifu!' },
          { speaker: 'PEOPLE', isResponse: true, fr: 'Comme il était au commencement, maintenant et toujours, aux siècles des siècles. Amen !', en: 'As it was in the beginning, is now, and ever shall be, world without end. Amen!', sw: 'Kama mwanzo, na sasa, na daima, hata milele. Amina!' }
        ]
      },
      {
        id: 'dom_confession',
        title: { fr: 'Examen de Conscience & Confession', en: 'Morning Confession', sw: 'Kukiri Zambi kwa Asubui' },
        posture: 'KNEEL',
        content: {
          fr: 'Seigneur notre Dieu, nous venons devant toi en ce commencement de jour. Nous te confessons nos manquements, nos doutes et nos faiblesses. Purifie nos pensées et oriente nos pas selon ta volonté sainte. Par Jésus-Christ notre Seigneur. Amen.',
          en: 'Lord our God, we come before you at the dawning of this day. We confess our shortcomings, doubts, and infirmities. Cleanse our minds and direct our paths in accordance with your holy will. Through Jesus Christ our Lord. Amen.',
          sw: 'Bwana Mungu wetu, tunakuja mbele yako mapema asubuhi ya leo. Tunatubu makosa yetu, mashaka na unyonge wetu. Takasa fikra zetu na uongoze hatua zetu kwa mapenzi yako matakatifu. Kwa njia ya Yesu Kristo Bwana wetu. Amina.'
        }
      },
      {
        id: 'dom_collect_grace',
        title: { fr: 'Collecte pour la Grâce de ce Jour', en: 'Collect for Grace', sw: 'Ombi la Neema ya Siku' },
        posture: 'KNEEL',
        content: {
          fr: 'Seigneur, notre Père céleste, Dieu tout-puissant et éternel, qui nous as fait parvenir sains et saufs au commencement de ce jour : garde-nous aujourd’hui par ta puissance infinie ; fais que nous ne tombions dans aucun péché et ne courions vers aucun danger, mais que toutes nos actions soient dirigées par ta providence pour accomplir ce qui est juste à tes yeux, par Jésus-Christ notre Seigneur. Amen.',
          en: 'O Lord, our heavenly Father, almighty and everlasting God, who hast safely brought us to the beginning of this day: defend us in the same with thy mighty power; and grant that this day we fall into no sin, neither run into any kind of danger; but that all our doings may be ordered by thy governance, to do always that is righteous in thy sight; through Jesus Christ our Lord. Amen.',
          sw: 'Ee Bwana, Baba yetu wa mbinguni, Mungu Mwenyezi wa milele, uliyetufikisha salama mwanzo wa siku hii ya leo: tulinde leo kwa uwezo wako mkuu; utujalie tusitende zambi yoyote, wala tusiingie katika hatari yoyote, lakini mambo yetu yote yaongozwe na ulinzi wako, tutende yaliyo sawa machoni pako daima; kwa njia ya Yesu Kristo Bwana wetu. Amina.'
        }
      }
    ]
  },

  evening: {
    id: 'office_evening',
    title: {
      fr: 'Prière du Soir (Vespérale / Complies)',
      en: 'Evening Prayer (Evensong)',
      sw: 'Sala ya Jioni ya Kila Siku'
    },
    sections: [
      {
        id: 'doe_light',
        title: { fr: 'Lumière et Invocation Vespérale', en: 'Light & Invocation', sw: 'Nuru ya Jioni' },
        posture: 'STAND',
        dialogue: [
          { speaker: 'LEADER', fr: 'Le Seigneur tout-puissant nous accorde une nuit paisible et une fin heureuse.', en: 'The Lord Almighty grant us a quiet night and a perfect end.', sw: 'Bwana Mwenyezi atujalie usiku wa amani na mwisho mwema.' },
          { speaker: 'PEOPLE', isResponse: true, fr: 'Amen.', en: 'Amen.', sw: 'Amina.' },
          { speaker: 'LEADER', fr: 'Notre secours est dans le nom du Seigneur.', en: 'Our help is in the Name of the Lord.', sw: 'Msaada wetu u katika jina la Bwana.' },
          { speaker: 'PEOPLE', isResponse: true, fr: 'Qui a fait les cieux et la terre.', en: 'Who made heaven and earth.', sw: 'Aliyezifanya mbingu na dunia.' }
        ]
      },
      {
        id: 'doe_psalm',
        title: { fr: 'Psaume de la Nuit (Psaume 91)', en: 'Night Psalm (Psalm 91)', sw: 'Zaburi ya Usiku (Zaburi 91)' },
        posture: 'SIT',
        content: {
          fr: '« Celui qui demeure sous l’abri du Très-Haut repose à l’ombre du Tout-Puissant. Je dis à l’Éternel : Mon refuge et ma forteresse, mon Dieu en qui je me confie ! Car c’est lui qui te délivre du filet de l’oiseleur, de la peste et de ses ravages. Il te couvrira de ses plumes, et tu trouveras un refuge sous ses ailes... Tu ne craindras ni les terreurs de la nuit, ni la flèche qui vole de jour. »',
          en: '“He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty. I will say of the Lord, He is my refuge and my fortress: my God; in him will I trust. Surely he shall deliver thee from the snare of the fowler, and from the noisome pestilence. He shall cover thee with his feathers, and under his wings shalt thou trust... Thou shalt not be afraid for the terror by night; nor for the arrow that flieth by day.”',
          sw: '« Aketiye mahali pa siri pake Aliye juu atakaa katika uvuli wake Mwenyezi. Nitasema, Bwana ndiye kimbilio langu na ngome yangu, Mungu wangu nitakayemtumaini. Maana yeye atakuokoa na mtego wa mwindaji, na katika tauni iharibuyo. Kwa manyoya yake atakufunika, na chini ya mbawa zake utapata kimbilio... Hutaogopa hofu ya usiku, wala mshale urukao mchana. »'
        }
      },
      {
        id: 'doe_nunc_dimittis',
        title: { fr: 'Nunc Dimittis (Cantique de Siméon)', en: 'Nunc Dimittis (Song of Simeon)', sw: 'Wimbo wa Simioni (Nunc Dimittis)' },
        posture: 'STAND',
        content: {
          fr: 'Maintenant, Seigneur, tu laisses ton serviteur s’en aller en paix, selon ta parole. Car mes yeux ont vu ton salut, salut que tu as préparé devant tous les peuples, Lumière pour éclairer les nations, et gloire d’Israël, ton peuple. Gloire au Père, au Fils et au Saint-Esprit, dès maintenant et pour toujours. Amen.',
          en: 'Lord, now lettest thou thy servant depart in peace, according to thy word. For mine eyes have seen thy salvation, which thou hast prepared before the face of all people; to be a light to lighten the Gentiles, and to be the glory of thy people Israel. Glory be to the Father, and to the Son, and to the Holy Ghost; as it was in the beginning, is now, and ever shall be. Amen.',
          sw: 'Sasa, Bwana, unamruhusu mtumishi wako aende kwa amani, sawasawa na neno lako. Kwa maana macho yangu yameuona wokovu wako, uliouweka tayari machoni pa watu wote; Nuru ya kuwaangazia Mataifa, na kuwa utukufu wa watu wako Israeli. Utukufu una Baba, na Mwana, na Roho Mtakatifu, kama mwanzo, na sasa, na hata milele. Amina.'
        }
      },
      {
        id: 'doe_collect_peace',
        title: { fr: 'Collecte pour la Paix et Protection Nocturne', en: 'Collect for Peace & Aid against Perils', sw: 'Ombi la Amani na Ulinzi wa Usiku' },
        posture: 'KNEEL',
        content: {
          fr: 'Illumine nos ténèbres, nous t’en supplions, Seigneur ; et par ta grande miséricorde, défends-nous contre tous les périls et dangers de cette nuit, pour l’amour de ton Fils unique, notre Sauveur Jésus-Christ. Amen.',
          en: 'Lighten our darkness, we beseech thee, O Lord; and by thy great mercy defend us from all perils and dangers of this night; for the love of thy only Son, our Saviour, Jesus Christ. Amen.',
          sw: 'Mwangaza gizani mwetu, tunakusihi Ee Bwana; na kwa rehema zako kuu utulinde katika hatari zote na maafa ya usiku huu; kwa ajili ya upendo wa Mwanao wa pekee, Mwokozi wetu Yesu Kristo. Amina.'
        }
      }
    ]
  },

  nationalLitanies: {
    id: 'litanies_rdc',
    title: {
      fr: 'Litanies pour la Paix et la Nation (RDC)',
      en: 'Litanies for Peace in DR Congo',
      sw: 'Maombi ya Dua kwa Jamhuri ya Kidemokrasia ya Kongo'
    },
    subtitle: {
      fr: 'Prières pour les populations éprouvées de Goma, Nord-Kivu, Ituri et tout l\'Est congolais',
      en: 'Prayers for the afflicted communities in Goma, North Kivu, Ituri, and Eastern DRC',
      sw: 'Maombi kwa ajili ya watu wanaotaabika huko Goma, Kivu ya Kaskazini, Ituri na Mashariki'
    },
    posture: 'KNEEL',
    dialogue: [
      {
        speaker: 'LEADER',
        fr: 'Pour la paix dans notre patrie, la RDC, pour la fin de la guerre et des violences armées :',
        en: 'For peace in our homeland DRC, for the end of war and armed violence:',
        sw: 'Kwa ajili ya amani katika nchi yetu ya Kongo, ili vita na mashambulizi ya silaha yakome:'
      },
      {
        speaker: 'PEOPLE',
        isResponse: true,
        fr: 'Seigneur, exauce-nous et délivre notre pays !',
        en: 'Lord, graciously hear us and deliver our nation!',
        sw: 'Ee Bwana, utusikie na uikomboe nchi yetu!'
      },
      {
        speaker: 'LEADER',
        fr: 'Pour les milliers de déplacés de guerre, les orphelins, les veuves et les familles sans abri autour de Goma et du camp de Mugunga :',
        en: 'For the thousands of displaced persons, orphans, widows, and homeless families around Goma:',
        sw: 'Kwa ajili ya maelfu ya wakimbizi wa vita, mayatima, wajane na watu wasio na makao mjini Goma:'
      },
      {
        speaker: 'PEOPLE',
        isResponse: true,
        fr: 'Sois leur refuge et leur consolateur, ô Dieu Tout-Puissant !',
        en: 'Be their shield and refuge, O Lord Almighty!',
        sw: 'Uwe ngome na faraja yao, Ee Mwenyezi Mungu!'
      },
      {
        speaker: 'LEADER',
        fr: 'Pour les dirigeants de notre pays et les autorités provinciales du Nord-Kivu, afin qu’ils gouvernent dans la justice et l’intégrité :',
        en: 'For the leaders of our nation and provincial authorities of North Kivu, that they may rule in justice and integrity:',
        sw: 'Kwa ajili ya viongozi wa nchi yetu na serikali ya jimbo la Kivu ya Kaskazini, watawale kwa haki na unyofu:'
      },
      {
        speaker: 'PEOPLE',
        isResponse: true,
        fr: 'Accorde-leur la sagesse venue d’en haut, Seigneur !',
        en: 'Grant them heavenly wisdom, O Lord!',
        sw: 'Uwajalie hekima itokayo juu mbinguni, Ee Bwana!'
      },
      {
        speaker: 'LEADER',
        fr: 'Pour l’Église Anglicane du Congo, notre Diocèse de Goma, nos évêques, nos pasteurs et nos fidèles, pour qu’ils soient des artisans de réconciliation :',
        en: 'For the Anglican Church of Congo, our Diocese of Goma, our bishops, pastors and laypeople, to be instruments of reconciliation:',
        sw: 'Kwa ajili ya Kanisa la Kianglikana Kongo, Jimbo letu la Goma, maaskofu na wachungaji wetu, wawe wajenzi wa amani na upatanisho:'
      },
      {
        speaker: 'PEOPLE',
        isResponse: true,
        fr: 'Remplis-nous de ton amour et de ta force, par Jésus-Christ notre Seigneur. Amen !',
        en: 'Fill us with your love and strength, through Jesus Christ our Lord. Amen!',
        sw: 'Utujaze upendo wako na uwezo wako, kwa njia ya Yesu Kristo Bwana wetu. Amina!'
      }
    ]
  }
};
