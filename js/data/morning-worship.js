/**
 * Culte du Matin / Morning Worship / Sala ya Asubui
 * Sources officielles : Culte Bilingue 2022 (p. 2-19) & Kitabu Cha Sala 1998 (p. 7-35)
 * Paroisse de la Trinité - Diocèse de Goma
 */

export const MORNING_WORSHIP_SERVICE = {
  id: 'morning_worship',
  title: {
    fr: 'Culte du Matin',
    en: 'Morning Worship',
    sw: 'Sala ya Asubui'
  },
  subtitle: {
    fr: 'Service de la Parole (Service of the Word)',
    en: 'Service of the Word',
    sw: 'Ibada ya Neno la Mungu'
  },
  sections: [
    {
      id: 'mw_welcome',
      title: {
        fr: '1. Accueil et Préparation',
        en: '1. Welcome & Preparation',
        sw: '1. Mwanzo na Makaribisho'
      },
      posture: 'STAND', // Debout
      items: [
        {
          speaker: 'LEADER',
          roleSpecific: false,
          rubric: {
            fr: 'L\'officiant salue l\'assemblée debout devant l\'autel.',
            en: 'The minister greets the congregation standing before the altar.',
            sw: 'Kiongozi anasimama mbele ya madhabahu na kuwasalimu watu wote.'
          },
          dialogue: [
            {
              speaker: 'LEADER',
              fr: 'Le Seigneur soit avec vous.',
              en: 'The Lord be with you.',
              sw: 'Bwana awe nanyi.'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Et avec ton esprit.',
              en: 'And also with you.',
              sw: 'Awe na roho yako pia.'
            },
            {
              speaker: 'LEADER',
              fr: 'Voici le jour que le Seigneur a fait !',
              en: 'This is the day that the Lord has made!',
              sw: 'Hii ndiyo siku aliyoifanya Bwana!'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Qu’il soit pour nous un sujet d’allégresse et de joie !',
              en: 'Let us rejoice and be glad in it!',
              sw: 'Tutaishangilia na kuifurahia!'
            }
          ]
        },
        {
          speaker: 'LEADER',
          roleSpecific: false,
          content: {
            fr: 'Bien-aimés dans le Seigneur, nous sommes rassemblés en présence du Dieu tout-puissant pour lui offrir notre louange et notre adoration, pour entendre sa sainte Parole, et pour lui confier les besoins du monde, de notre pays la République Démocratique du Congo, et de notre communauté.',
            en: 'Beloved in the Lord, we are gathered in the presence of Almighty God to offer our praise and thanksgiving, to hear his holy Word, and to lift up the needs of the world, our nation DRC, and our parish.',
            sw: 'Wapenzi katika Bwana, tumekusanyika mbele za Mungu Mwenyezi ili kumtolea sifa na heshima, kulisikia Neno lake takatifu, na kumuomba kwa ajili ya mahitaji ya dunia, nchi yetu ya Jamhuri ya Kidemokrasia ya Kongo na ushirika wetu.'
          }
        }
      ]
    },
    {
      id: 'mw_confession',
      title: {
        fr: '2. Confession des Péchés et Pardon',
        en: '2. Confession & Absolution',
        sw: '2. Kukiri Zambi na Msamaha'
      },
      posture: 'KNEEL', // À genoux
      items: [
        {
          speaker: 'LEADER',
          roleSpecific: false,
          rubric: {
            fr: 'Tous s’agenouillent ou s’inclinent humblement dans le silence du cœur.',
            en: 'All kneel or bow down humbly in silent self-examination.',
            sw: 'Watu wote wanapiga magoti au kuinama kwa unyenyekevu kimya kimya.'
          },
          content: {
            fr: 'Approchons-nous donc avec un cœur sincère et une pleine foi, et confessons nos péchés à Dieu notre Père :',
            en: 'Let us draw near with a true heart and full assurance of faith, confessing our sins to God our Father:',
            sw: 'Basi tukaribie kwa moyo wa kweli katika uthabiti wa imani, tukitubu na kuziungama zambi zetu mbele ya Mungu Baba yetu:'
          }
        },
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            fr: 'Dieu tout-puissant, Père très miséricordieux, nous nous sommes égarés loin de tes voies comme des brebis perdues. Nous avons suivi les désirs égoïstes de nos propres cœurs. Nous avons péché contre toi par pensées, par paroles et par actions, par ce que nous avons fait et par ce que nous avons négligé de faire. Pardonne-nous, Seigneur, pour l’amour de ton Fils Jésus-Christ ; purifie nos vies et donne-nous de te servir dans la sainteté et la paix. Amen.',
            en: 'Almighty God, most merciful Father, we have erred and strayed from thy ways like lost sheep. We have followed too much the devices and desires of our own hearts. We have offended against thy holy laws by thought, word, and deed, by what we have done, and by what we have left undone. Have mercy upon us, O Lord; forgive us all that is past, for the sake of thy Son Jesus Christ, and grant that we may hereafter serve thee in newness of life. Amen.',
            sw: 'Mungu Mwenyezi, Baba wa rehema, tumepotoka na kuziacha njia zako kama kondoo waliopotea. Tumefuata tamaa za mioyo yetu. Tumeasi maagizo yako matakatifu kwa mawazo, maneno na matendo, kwa mambo tuliyoyafanya na yale tuliyoacha kuyafanya. Uturehemu, Ee Bwana, kwa ajili ya Mwanao Yesu Kristo; tusamehe yote yaliyopita, utuwezeshe kukutumikia kwa maisha mapya kwa utukufu wa jina lako takatifu. Amina.'
          }
        },
        {
          speaker: 'ABSOLUTION_BRANCH',
          isAbsolution: true,
          rubric: {
            fr: 'Différence canonique majeure selon le rôle : Le prêtre prononce le pardon autoritatif au nom du Christ (« vous »). Le diacre ou laïc prie humblement pour l\'absolution commune (« nous »).',
            en: 'Major canonical role distinction: The priest pronounces authoritative absolution ("you"). A deacon or lay leader uses the prayer of imploration ("us").',
            sw: 'Agizo la kipekee: Kasisi anatangaza msamaha kwa mamlaka ("ninyi"). Diakoni au msomaji anaomba msamaha pamoja na wote ("sisi").'
          },
          priestVariant: {
            speaker: 'PRIEST',
            speakerTitle: { fr: 'Le Prêtre / L\'Évêque', en: 'The Priest / Bishop', sw: 'Kasisi / Askofu' },
            fr: 'Que le Dieu tout-puissant, qui pardonne à tous ceux qui se repentent véritablement, vous fasse miséricorde, vous pardonne et vous délivre de tous vos péchés, vous confirme et vous fortifie en tout bien, et vous conduise à la vie éternelle, par Jésus-Christ notre Seigneur.',
            en: 'Almighty God, who pardons all who truly repent, have mercy upon you, pardon and deliver you from all your sins, confirm and strengthen you in all goodness, and bring you to eternal life; through Jesus Christ our Lord.',
            sw: 'Mungu Mwenyezi, anayewasamehe wote wanaotubu kwa moyo wa kweli, awarehemu, awasamehe na kuwaokoa katika zambi zenu zote; awatie nguvu katika wema wote, na kuwafikisha kwenye uzima wa milele, kwa njia ya Yesu Kristo Bwana wetu.'
          },
          layLeaderVariant: {
            speaker: 'LAY_LEADER',
            speakerTitle: { fr: 'Diacre / Officiant Laïc', en: 'Deacon / Lay Officiant', sw: 'Diakoni / Kiongozi Mlei' },
            fr: 'Dieu de miséricorde, accorde-nous le pardon et la paix, afin que nous soyons purifiés de tous nos péchés et que nous puissions te servir d’un esprit serein, par Jésus-Christ notre Seigneur.',
            en: 'Grant, we beseech thee, merciful Lord, to thy faithful people pardon and peace, that they may be cleansed from all their sins, and serve thee with a quiet mind; through Jesus Christ our Lord.',
            sw: 'Ee Bwana mwenye rehema, tunakusihi uwape watu wako waaminifu msamaha na amani, ili watakaswe kutoka zambi zao zote, wakutumikie kwa moyo mtulivu; kwa njia ya Yesu Kristo Bwana wetu.'
          },
          response: {
            speaker: 'PEOPLE',
            isResponse: true,
            fr: 'Amen.',
            en: 'Amen.',
            sw: 'Amina.'
          }
        }
      ]
    },
    {
      id: 'mw_gloria',
      title: {
        fr: '3. Cantique de Louange (Gloria / Kyrie)',
        en: '3. Praise (Gloria in Excelsis / Kyrie)',
        sw: '3. Wimbo wa Utukufu (Utukufu / Kyrie)'
      },
      posture: 'STAND', // Debout
      conditionalNote: {
        fr: 'Règle liturgique : Le Gloria est proclamé avec allégresse durant les temps festifs et ordinaires. En temps de Carême (Violet), il est omis et remplacé par le Kyrie Eleison.',
        en: 'Liturgical rule: The Gloria is sung with joy during festive and ordinary times. In Lent (Purple), it is omitted and replaced by the Kyrie Eleison.',
        sw: 'Sheria ya liturjia: Utukufu unaimbwa kwa shangwe siku za kawaida na sikukuu. Wakati wa Kufunga (Zambarau), unakatwa na badala yake unaimbwa Bwana Uturehemu (Kyrie).'
      },
      items: [
        {
          speaker: 'ALL',
          seasonFilter: 'NOT_LENT',
          content: {
            fr: 'Gloire à Dieu au plus haut des cieux, et paix sur la terre aux hommes qu’il aime ! Nous te louons, nous te bénissons, nous t’adorons, nous te glorifions, nous te rendons grâces pour ton immense gloire, Seigneur Dieu, Roi du ciel, Dieu le Père tout-puissant ! Seigneur Jésus-Christ, Fils unique du Père, Agneau de Dieu, qui enlèves le péché du monde, reçois notre prière. Toi qui es assis à la droite du Père, aie pitié de nous. Car toi seul es saint, toi seul es Seigneur, toi seul es le Très-Haut, Jésus-Christ, avec le Saint-Esprit, dans la gloire de Dieu le Père. Amen !',
            en: 'Glory to God in the highest, and peace to his people on earth! Lord God, heavenly King, almighty God and Father, we worship you, we give you thanks, we praise you for your glory. Lord Jesus Christ, only Son of the Father, Lord God, Lamb of God, you take away the sin of the world: have mercy on us; you are seated at the right hand of the Father: receive our prayer. For you alone are the Holy One, you alone are the Lord, you alone are the Most High, Jesus Christ, with the Holy Spirit, in the glory of God the Father. Amen!',
            sw: 'Utukufu kwa Mungu juu mbinguni, na amani duniani kwa watu aliowapenda! Tunakusifu, tunakuhimidi, tunakuabudu, tunakutukuza, tunakushukuru kwa ajili ya utukufu wako mkuu, Ee Bwana Mungu, Mfalme wa mbinguni, Mungu Baba Mwenyezi. Ee Bwana Yesu Kristo, Mwana wa pekee wa Baba, Mwana-Kondoo wa Mungu, uondoaye zambi za ulimwengu, pokea ombi letu. Wewe uliyeketi mkono wa kuume wa Baba, uturehemu. Kwa kuwa wewe peke yako u Mtakatifu, wewe peke yako u Bwana, wewe peke yako u Aliye Juu, Yesu Kristo, pamoja na Roho Mtakatifu, katika utukufu wa Mungu Baba. Amina!'
          }
        },
        {
          speaker: 'ALL',
          seasonFilter: 'LENT_ONLY',
          content: {
            fr: 'Seigneur, prends pitié de nous. / O Christ, prends pitié de nous. / Seigneur, prends pitié de nous.',
            en: 'Lord, have mercy upon us. / Christ, have mercy upon us. / Lord, have mercy upon us.',
            sw: 'Bwana, uturehemu. / Kristo, uturehemu. / Bwana, uturehemu.'
          }
        }
      ]
    },
    {
      id: 'mw_readings',
      title: {
        fr: '4. Ministère de la Parole (Lectures & Lectionnaire)',
        en: '4. Ministry of the Word (Readings)',
        sw: '4. Huduma ya Neno (Masomo ya Biblia)'
      },
      posture: 'SIT', // Assis pour les premières lectures, debout pour l'évangile
      items: [
        {
          speaker: 'READER',
          roleSpecific: false,
          rubric: {
            fr: 'L\'assemblée s\'assied pour la lecture de l\'Ancien Testament ou de l\'Épître.',
            en: 'The congregation sits for the First Reading or Epistle.',
            sw: 'Watu wote wanakaa chini kusikiliza somo la Agano la Kale au Waraka.'
          },
          dialogue: [
            {
              speaker: 'READER',
              fr: 'Lecture tirée du Livre du prophète Amos, chapitre 8, versets 4 à 7.',
              en: 'A reading from the Book of the prophet Amos, chapter 8, verses 4 to 7.',
              sw: 'Somo linatoka katika Kitabu cha Nabii Amosi, sura ya 8, mistari ya 4 hadi 7.'
            },
            {
              speaker: 'READER',
              fr: '« Écoutez ceci, vous qui dévorez l’indigent, et qui ruinez les humbles du pays... L’Éternel l’a juré par la gloire de Jacob : Je n’oublierai jamais aucun de leurs actes. »',
              en: '“Hear this, you that trample on the needy, and bring to ruin the poor of the land... The Lord has sworn by the pride of Jacob: Surely I will never forget any of their deeds.”',
              sw: '« Sikilizeni hili, ninyi mnaotaka kuwameza maskini, na kuwakomesha wanyonge wa nchi... Bwana ameapa kwa fahari ya Yakobo, Hakika sitayasahau matendo yao hata milele. »'
            },
            {
              speaker: 'READER',
              fr: 'Ceci est la Parole du Seigneur.',
              en: 'This is the Word of the Lord.',
              sw: 'Hili ndilo Neno la Bwana.'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Nous rendons grâces à Dieu.',
              en: 'Thanks be to God.',
              sw: 'Tumshukuru Mungu.'
            }
          ]
        },
        {
          speaker: 'READER',
          roleSpecific: false,
          rubric: {
            fr: 'Tous se lèvent pour l\'Évangile de notre Seigneur Jésus-Christ.',
            en: 'All stand for the Holy Gospel of our Lord Jesus Christ.',
            sw: 'Watu wote wanasimama kwa ajili ya Injili Takatifu ya Bwana wetu Yesu Kristo.'
          },
          dialogue: [
            {
              speaker: 'READER',
              fr: 'Évangile de notre Seigneur Jésus-Christ selon saint Luc, chapitre 16.',
              en: 'The Holy Gospel of our Lord Jesus Christ according to Saint Luke, chapter 16.',
              sw: 'Injili Takatifu ya Bwana wetu Yesu Kristo kama ilivyoandikwa na Mtakatifu Luka, sura ya 16.'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Gloire à toi, Seigneur Jésus !',
              en: 'Glory to you, Lord Christ!',
              sw: 'Utukufu uwe kwako, Ee Bwana!'
            },
            {
              speaker: 'READER',
              fr: '« Jésus dit à ses disciples : Aucun serviteur ne peut servir deux maîtres... Vous ne pouvez servir Dieu et l\'Argent. »',
              en: '“Jesus said to his disciples: No servant can serve two masters... You cannot serve God and wealth.”',
              sw: '« Yesu akawaambia wanafunzi wake: Hakuna mtumishi awezaye kutumikia mabwana wawili... Hamwezi kumtumikia Mungu na mali. »'
            },
            {
              speaker: 'READER',
              fr: 'Acclamons l’Évangile du salut.',
              en: 'The Gospel of the Lord.',
              sw: 'Hii ndiyo Injili ya Bwana.'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Louange à toi, Seigneur Jésus-Christ !',
              en: 'Praise to you, Lord Jesus Christ!',
              sw: 'Sifa iwe kwako, Ee Kristo!'
            }
          ]
        }
      ]
    },
    {
      id: 'mw_creed',
      title: {
        fr: '5. Symbole des Apôtres (Profession de Foi)',
        en: '5. The Apostles’ Creed',
        sw: '5. Imani ya Mitume'
      },
      posture: 'STAND', // Debout
      items: [
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            fr: 'Je crois en Dieu, le Père tout-puissant, Créateur du ciel et de la terre. Et en Jésus-Christ, son Fils unique, notre Seigneur, qui a été conçu du Saint-Esprit, est né de la Vierge Marie, a souffert sous Ponce Pilate, a été crucifié, est mort et a été enseveli, est descendu aux enfers ; le troisième jour est ressuscité des morts, est monté aux cieux, est assis à la droite de Dieu le Père tout-puissant, d’où il viendra juger les vivants et les morts. Je crois au Saint-Esprit, à la sainte Église universelle, à la communion des saints, à la rémission des péchés, à la résurrection de la chair, et à la vie éternelle. Amen.',
            en: 'I believe in God the Father Almighty, Maker of heaven and earth. And in Jesus Christ his only Son our Lord, who was conceived by the Holy Ghost, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, dead, and buried; he descended into hell; the third day he rose again from the dead; he ascended into heaven, and sitteth on the right hand of God the Father Almighty; from thence he shall come to judge the quick and the dead. I believe in the Holy Ghost, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and the life everlasting. Amen.',
            sw: 'Namwamini Mungu Baba Mwenyezi, Muumba wa mbingu na dunia. Na Yesu Kristo, Mwanawe wa pekee, Bwana wetu; aliyetungwa mimba kwa uwezo wa Roho Mtakatifu, akazaliwa na Bikira Maria; akateswa chini ya Pontio Pilato, akasulubiwa, akafa, akazikwa; akashuka kuzimu; siku ya tatu akafufuka katika wafu; akapaa mbinguni, ameketi mkono wa kuume wa Mungu Baba Mwenyezi; kutoka huko atakuja kuwahukumu walio hai na wafu. Namwamini Roho Mtakatifu; Kanisa Takatifu lililo moja popote; ushirika wa watakatifu; msamaha wa zambi; ufufuko wa mwili; na uzima wa milele. Amina.'
          }
        }
      ]
    },
    {
      id: 'mw_intercessions',
      title: {
        fr: '6. Prières d’Intercession & Litanies pour la RDC',
        en: '6. Intercessions & Prayers for the Nation (DRC)',
        sw: '6. Maombi ya Maombezi na Amani ya Kongo'
      },
      posture: 'KNEEL', // À genoux
      items: [
        {
          speaker: 'LEADER',
          roleSpecific: false,
          dialogue: [
            {
              speaker: 'LEADER',
              fr: 'Prions pour la paix et la consolation dans notre pays, la République Démocratique du Congo, et spécialement pour les populations meurtries du Nord-Kivu, de l’Ituri et de l’Est :',
              en: 'Let us pray for peace and restoration in our nation, the Democratic Republic of Congo, and especially for the suffering communities of North Kivu, Ituri, and the East:',
              sw: 'Tuombe kwa ajili ya amani na faraja katika nchi yetu ya Kongo, na hasa kwa ajili ya watu wanaoteseka katika Kivu ya Kaskazini, Ituri na sehemu zote za Mashariki:'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Seigneur de miséricorde, écoute notre prière et accorde ta paix à notre terre.',
              en: 'Lord of mercy, hear our prayer and grant your peace to our land.',
              sw: 'Ee Bwana wa rehema, usikie maombi yetu na uipe nchi yetu amani yako.'
            },
            {
              speaker: 'LEADER',
              fr: 'Prions pour l\'Église de Dieu, pour notre Archevêque, notre Évêque du Diocèse de Goma, nos prêtres, nos diacres et tous les fidèles :',
              en: 'Let us pray for the Church of God, for our Archbishop, our Bishop of Goma, our clergy, and all faithful people:',
              sw: 'Tuombe kwa ajili ya Kanisa la Mungu, Askofu Mkuu, Askofu wetu wa Jimbo la Goma, makasisi, mashemasi na waumini wote:'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Revêts tes serviteurs de justice et de ferveur pour proclamer l’Évangile de vérité.',
              en: 'Clothe your ministers with righteousness and zeal to proclaim the Gospel of truth.',
              sw: 'Uwavishe watumishi wako haki na bidii ya kutangaza Injili ya ukweli.'
            }
          ]
        },
        {
          speaker: 'ALL',
          isResponse: true,
          rubric: {
            fr: 'Tous récitent ensemble la Prière du Seigneur :',
            en: 'All join together in praying the Lord’s Prayer:',
            sw: 'Wote wanaomba pamoja Sala ya Bwana:'
          },
          content: {
            fr: 'Notre Père qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel. Donne-nous aujourd’hui notre pain de ce jour. Pardonne-nous nos offenses, comme nous pardonnons aussi à ceux qui nous ont offensés. Et ne nous laisse pas entrer en tentation, mais délivre-nous du Mal. Car c’est à toi qu’appartiennent le règne, la puissance et la gloire, aux siècles des siècles. Amen.',
            en: 'Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done; on earth as it is in heaven. Give us this day our daily bread. And forgive us our trespasses, as we forgive those who trespass against us. And lead us not into temptation; but deliver us from evil. For thine is the kingdom, the power, and the glory, for ever and ever. Amen.',
            sw: 'Baba yetu uliye mbinguni, Jina lako litukuzwe, Ufalme wako uje, Mapenzi yako yatimizwe hapa duniani kama huko mbinguni. Utupe leo riziki yetu ya kila siku. Utusamehe makosa yetu, kama sisi tunavyowasamehe waliotukosea. Na usitutie majaribuni, lakini utuokoe na yule mwovu. Kwa kuwa ufalme ni wako, na nguvu, na utukufu, hata milele. Amina.'
          }
        }
      ]
    },
    {
      id: 'mw_blessing',
      title: {
        fr: '7. Bénédiction Pastorale et Renvoi',
        en: '7. Blessing & Dismissal',
        sw: '7. Baraka na Kuagana'
      },
      posture: 'STAND', // Debout
      items: [
        {
          speaker: 'BLESSING_BRANCH',
          rubric: {
            fr: 'En présence d’un prêtre ou de l’évêque, la bénédiction sacerdotale est donnée. Un laïc conclut par la grâce de 2 Corinthiens 13:13.',
            en: 'In the presence of a priest or bishop, the priestly blessing is given. A lay person concludes with the grace of 2 Corinthians 13:14.',
            sw: 'Mbele ya Kasisi au Askofu, baraka ya kichungaji inatolewa. Kiongozi mlei anamalizia kwa neema ya 2 Wakorintho 13:14.'
          },
          priestVariant: {
            speaker: 'PRIEST',
            fr: 'Que la paix de Dieu, qui surpasse toute intelligence, garde vos cœurs et vos pensées dans la connaissance et l’amour de Dieu et de son Fils Jésus-Christ notre Seigneur ; et que la bénédiction du Dieu tout-puissant, le Père, le Fils et le Saint-Esprit, descende sur vous et y demeure à jamais.',
            en: 'The peace of God, which passes all understanding, keep your hearts and minds in the knowledge and love of God, and of his Son Jesus Christ our Lord; and the blessing of God Almighty, the Father, the Son, and the Holy Spirit, be amongst you and remain with you always.',
            sw: 'Amani ya Mungu, ipitayo akili zote, ilinde mioyo yenu na nia zenu katika kumjua na kumpenda Mungu na Mwanawe Yesu Kristo Bwana wetu; na baraka ya Mungu Mwenyezi, Baba, Mwana, na Roho Mtakatifu, iwe nanyi na ikae nanyi daima.'
          },
          layLeaderVariant: {
            speaker: 'LAY_LEADER',
            fr: 'Que la grâce de notre Seigneur Jésus-Christ, l’amour de Dieu le Père, et la communion du Saint-Esprit soient avec nous tous, maintenant et pour toujours.',
            en: 'The grace of our Lord Jesus Christ, and the love of God, and the fellowship of the Holy Spirit, be with us all evermore.',
            sw: 'Neema ya Bwana wetu Yesu Kristo, na upendo wa Mungu Baba, na ushirika wa Roho Mtakatifu, ukae nasi sote sasa na hata milele.'
          },
          response: {
            speaker: 'PEOPLE',
            isResponse: true,
            fr: 'Amen. / Allez dans la paix du Christ ! / Nous rendons grâces à Dieu !',
            en: 'Amen. / Go in peace to love and serve the Lord! / Thanks be to God!',
            sw: 'Amina. / Enendeni kwa amani ya Kristo! / Tumshukuru Mungu!'
          }
        }
      ]
    }
  ]
};
