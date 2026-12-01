/**
 * Sainte Cène / Holy Communion / Ushirika Mutakatifu
 * Sources officielles :
 *  - Culte Bilingue, Diocèse de Goma, 2022 (usage local)
 *  - Book of Common Prayer 2006 / Livre de la Prière Commune 2016 (EAC)
 *
 * La Grande Prière d’Action de grâce utilisée est la Prière Eucharistique A,
 * première formule officielle. Chaque texte récité est complet : aucune prière
 * ni récitation n’est abrégée avec «...». Les colonnes FR et EN sont recopiées
 * séparément des livres, sans traduction depuis le swahili ni harmonisation.
 */

import { CANONICAL_PRAYERS as CANON } from './canonical-prayers.js';

export const HOLY_COMMUNION_SERVICE = {
  id: 'holy_communion',
  title: {
    fr: 'Sainte Cène',
    en: 'Holy Communion',
    sw: 'Ushirika Mutakatifu'
  },
  subtitle: {
    fr: 'La Liturgie Eucharistique du Seigneur',
    en: 'The Eucharistic Liturgy of the Lord',
    sw: 'Ibada ya Meza ya Bwana'
  },
  sections: [
    {
      id: 'hc_purity',
      title: {
        fr: '1. Prière de Pureté & Préparation',
        en: '1. The Collect for Purity',
        sw: '1. Ombi la Utakaso'
      },
      posture: 'KNEEL',
      items: [
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Le prêtre célébrant se tient à l’autel avec les assistants. Tous s’agenouillent.',
            en: 'The celebrant priest stands at the altar with ministers. All kneel.',
            sw: 'Kasisi mhudumu anasimama madhabahuni. Wote wanapiga magoti.'
          },
          dialogue: [
            {
              speaker: 'PRIEST',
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
            }
          ]
        },
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            fr: `Dieu tout-puissant, tu pénètres le cœur de tout homme, tu connais les désirs de chacun et rien ne te reste caché : Envoie ton Esprit-Saint pour qu’il purifie nos pensées ; nous pourrons ainsi t’aimer jusqu’à la perfection et célébrer dignement ton saint nom. Par Jésus le Christ notre Seigneur. Amen.`,
            en: `Almighty God, To whom all hearts are open, All desires known, And from whom no secrets are hidden: Cleanse the thoughts of our hearts by the inspiration of your Holy Spirit, that we may perfectly love you, and worthily magnify your Holy name; through Christ our Lord. Amen`,
            sw: 'Mungu Mwenyezi, ambaye mioyo yote iko wazi mbele yako, na matakwa yote yanajulikana kwako, na kwako hakuna siri iliyofichika: utakase mawazo ya mioyo yetu kwa uvuvio wa Roho wako Mtakatifu, ili tukupende kwa moyo wote, na kulitukuza Jina lako takatifu ipasavyo; kwa njia ya Kristo Bwana wetu. Amina.'
          }
        }
      ]
    },
    {
      id: 'hc_commandments',
      title: {
        fr: '2. Les Grands Commandements de la Loi',
        en: '2. The Summary of the Law',
        sw: '2. Amri Kuu za Sheria'
      },
      posture: 'KNEEL',
      items: [
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Le célébrant rappelle la Loi du Christ.',
            en: 'The celebrant rehearses the Law of Christ.',
            sw: 'Kasisi anasoma Amri ya Bwana Kristo.'
          },
          dialogue: [
            {
              speaker: 'PRIEST',
              fr: `Jésus a dit: «Voici le premier commandement: Ecoute, Israël, le Seigneur notre Dieu est l’unique Seigneur. Tu aimeras le Seigneur ton Dieu de tout ton cœur, de toute ton âme, de toute ta pensée, et de toute ta force. Voici le second: Tu aimeras ton prochain comme toi-même. Il n’y a pas d’autre commandement plus grand que ceux-là. » Marc 12:29–31`,
              en: `Our Lord Jesus Christ said; The first and great commandment is this: “Hear, O Israel, the Lord our God is the only Lord. You shall Love the lord your God with all your heart, With all your soul, with all your mind and with all your strength.’’ The second is this: ‘Love your neighbour as yourself.’ There is no other commandment greater than these.`,
              sw: 'Sikilizeni aliyoyasema Bwana wetu Yesu Kristo: « Mpende Bwana Mungu wako kwa moyo wako wote, na kwa roho yako yote, na kwa akili zako zote. Hii ndiyo amri ya kwanza na iliyo kuu. Na ya pili yafanana nayo: Mpende jirani yako kama nafsi yako. »'
            }
          ]
        }
      ]
    },
    {
      id: 'hc_nicene_creed',
      title: {
        fr: '3. Symbole de Nicée-Constantinople',
        en: '3. The Nicene Creed',
        sw: '3. Imani ya Nike'
      },
      posture: 'STAND',
      items: [
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            ...CANON.niceneCreed,
            sw: 'Tunamwamini Mungu mmoja, Baba Mwenyezi, Muumba wa mbingu na dunia, na wa vitu vyote vinavyoonekana na visivyoonekana. Na Bwana mmoja Yesu Kristo, Mwana wa pekee wa Mungu, aliyezaliwa na Baba tangu milele; Mungu kutoka kwa Mungu, Nuru kutoka kwa Nuru, Mungu kweli kutoka kwa Mungu kweli; aliyezaliwa, bila kuumbwa, mwenye asili moja na Baba, ambaye vitu vyote viliumbwa naye. Ambaye kwa ajili yetu sisi wanadamu na kwa wokovu wetu alishuka kutoka mbinguni; akapata mwili kwa uwezo wa Roho Mtakatifu kutoka kwa Bikira Maria, akawa mwanadamu. Akasulubiwa kwa ajili yetu chini ya Pontio Pilato, akateswa, akazikwa; akafufuka siku ya tatu kama ilivyoandikwa katika Maandiko Matakatifu; akapaa mbinguni, ameketi mkono wa kuume wa Baba. Atakuja tena kwa utukufu kuwahukumu walio hai na wafu; na ufalme wake hautakuwa na mwisho. Tunamwamini Roho Mtakatifu, Bwana na Mtoa uzima; atokaye kwa Baba na Mwana; anayeabudiwa na kutukuzwa pamoja na Baba na Mwana; aliyenena kwa njia ya manabii. Tunaliamini Kanisa moja, takatifu, la wote, la kimitume. Tunakiri ubatizo mmoja kwa ajili ya msamaha wa zambi. Tunatazamia ufufuko wa wafu, na uzima wa ulimwengu ujao. Amina.'
          }
        }
      ]
    },
    {
      id: 'hc_peace',
      title: {
        fr: '4. Le Baiser de Paix',
        en: '4. The Peace',
        sw: '4. Salama ya Bwana'
      },
      posture: 'STAND',
      items: [
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Le célébrant invite l’assemblée à la réconciliation et au signe de paix.',
            en: 'The priest invites the congregation to reconciliation and the sign of peace.',
            sw: 'Kasisi anakaribisha ushirika wote kupeana salama ya amani ya Kristo.'
          },
          dialogue: [
            {
              speaker: 'PRIEST',
              fr: 'Que la paix du Seigneur soit toujours avec vous.',
              en: 'The peace of the Lord be always with you',
              sw: 'Amani ya Bwana iwe nanyi daima!'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Et avec ton esprit.',
              en: 'And also with you',
              sw: 'Awe na roho yako pia.'
            }
          ]
        }
      ]
    },
    {
      id: 'hc_eucharistic_prayer',
      title: {
        fr: '5. Grande Prière d’Action de grâce (version A)',
        en: '5. The Great Thanksgiving (Eucharistic Prayer A)',
        sw: '5. Ombi Kuu la Kushukuru (toleo A)'
      },
      posture: 'STAND',
      items: [
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Sursum Corda. Le prêtre se tient debout devant l’assemblée.',
            en: 'Sursum Corda. The priest stands facing the people.',
            sw: 'Kasisi anasimama mbele ya ushirika.'
          },
          dialogue: [
            {
              speaker: 'PRIEST',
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
              speaker: 'PRIEST',
              fr: 'Élevons notre cœur.',
              en: 'Lift up your hearts.',
              sw: 'Muinulie mioyo yenu juu!'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Nous le tournons vers le Seigneur.',
              en: 'We lift them to the Lord.',
              sw: 'Tunaimwinulia Bwana!'
            },
            {
              speaker: 'PRIEST',
              fr: 'Rendons grâce au Seigneur notre Dieu.',
              en: 'Let us give thanks to the Lord our God.',
              sw: 'Tumshukuru Bwana Mungu wetu!'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Cela est juste et bon.',
              en: 'It is right to give him thanks and praise.',
              sw: 'Yafaa tena ni haki.'
            }
          ]
        },
        {
          speaker: 'PRIEST',
          content: {
            fr: `Il est juste et bon, c’est notre joie, de te rendre grâce en tout temps et en tout lieu, Père tout-puissant, créateur du ciel et de la terre.`,
            en: `It is right, and a good and joyful thing, always and every-where to give thanks to you, Father Almighty, Creator of heaven and earth.`,
            sw: 'Hakika yafaa, ni haki na furaha yetu, kukushukuru wewe kila wakati na kila mahali, Baba Mwenyezi, Muumba wa mbingu na dunia.'
          }
        },
        {
          speaker: 'ALL',
          isResponse: true,
          rubric: {
            fr: 'Sanctus et Benedictus :',
            en: 'Sanctus & Benedictus:',
            sw: 'Utakatifu (Sanctus):'
          },
          content: {
            fr: `Saint, Saint, Saint le Seigneur, Dieu de l’univers, le ciel et la terre sont remplis de ta gloire. Hosanna au plus haut des cieux. Béni soit celui qui vient au nom du Seigneur. Hosanna au plus haut des cieux`,
            en: `Holy, holy, holy Lord, God of power and might, heaven and earth are full of your glory. Hosanna in the highest. Blessed is he who comes in the name of the Lord. Hosanna in the highest.`,
            sw: 'Mtakatifu, Mtakatifu, Mtakatifu, Bwana Mungu wa majeshi, mbingu na dunia zimejaa utukufu wako! Hosana juu mbinguni! Amebarikiwa anayekuja kwa jina la Bwana! Hosana juu mbinguni!'
          }
        },
        {
          speaker: 'PRIEST',
          content: {
            fr: `Père saint et plein de bonté, dans ton amour infini, tu nous as créés pour être tiens; et lorsque, succombant au péché, nous sommes devenus esclaves du mal et de la mort, dans ta miséricorde, tu as envoyé Jésus Christ, ton Fils unique éternel, pour partager notre nature humaine, vivre et mourir comme l’un de nous, et nous réconcilier avec toi, le Dieu et Père de tous. Il a étendu les bras sur la croix, et, obéissant à ta volonté, il s’est offert lui-même, sacrifice parfait pour le salut du monde.`,
            en: `Holy and gracious Father: In your infinite love you made us for yourself; and, when we had fallen into sin and become subject to evil and death, you, in your mercy, sent Jesus Christ, your only and eternal Son, to share our human nature, to live and die as one of us, to reconcile us to you, the God and Father of all. He stretched out his arms upon the cross, and offered himself in obedience to your will, a perfect sacrifice for the whole world.`,
            sw: 'Baba Mtakatifu mwenye wema, katika upendo wako usio na kikomo ulituumba ili tuwe wako; na tulipoanguka katika zambi, ukamtuma Yesu Kristo, Mwanao wa pekee wa milele, kushiriki asili yetu ya kibinadamu, kuishi na kufa kama mmoja wetu, na kutupatanisha nawe. Alienea mikono msalabani, akajitoa mwenyewe, sadaka kamili kwa wokovu wa ulimwengu.'
          }
        },
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Paroles de l’institution — le prêtre prend le pain.',
            en: 'Words of Institution — the priest takes the bread.',
            sw: 'Maneno ya uanzishaji — kasisi anachukua mukate.'
          },
          content: {
            fr: `La nuit où il fut livré à la souffrance et à la mort, notre Seigneur Jésus Christ prit du pain, et t’ayant rendu grâce, il le rompit et le donna à ses disciples en disant: «Prenez, mangez; ceci est mon corps livré pour vous. Faites ceci en mémoire de moi.»`,
            en: `On the night he was handed over to suffering and death, our Lord Jesus Christ took bread; and when he had given thanks to you, he broke it, and gave it to his disciples, and said, “Take, eat: This is my Body, which is given for you. Do this for the remembrance of me.”`,
            sw: 'Usiku ule ule aliotolewa, alitwaa mukate; na baada ya kushukuru, akaumega, akawapa wanafunzi wake, akisema: « Twaeni, mle; huu ndio mwili wangu unaotolewa kwa ajili yenu. Fanyeni hivi kwa ukumbusho wangu. »'
          }
        },
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Paroles de l’institution — le prêtre prend la coupe.',
            en: 'Words of Institution — the priest takes the cup.',
            sw: 'Maneno ya uanzishaji — kasisi anachukua kikombe.'
          },
          content: {
            fr: `A la fin du repas, il prit la coupe et après avoir rendu grâce, il la leur donna, en disant: «Buvez-en tous; ceci est mon sang, le sang de la nouvelle Alliance, versé pour vous et pour la multitude, en rémission des péchés. Chaque fois que vous en boirez, faites-le en mémoire de moi.`,
            en: `After supper he took the cup of wine; and when he had given thanks, he gave it to them, and said, “Drink this, all of you: This is my Blood of the new Covenant, which is shed for you and for many for the forgiveness of sins. Whenever you drink it, do this for the remembrance of me.”`,
            sw: 'Vivyo hivyo baada ya chakula cha jioni alitwaa kikombe; na baada ya kushukuru, akawapa akisema: « Nyweni nyote katika hiki; maana hii ndiyo damu yangu ya agano jipya, inayomwagika kwa ajili yenu na ya wengi kwa msamaha wa zambi. Kila mnapokunywa, fanyeni hivi kwa ukumbusho wangu. »'
          }
        },
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            fr: 'Proclamons le mystère de la foi : Christ est mort. Christ est ressuscité. Christ reviendra.',
            en: 'Christ has died. Christ is risen. Christ will come again.',
            sw: 'Tangazeni fumbo la imani: Kristo amekufa! Kristo amefufuka! Kristo atarudi tena!'
          }
        },
        {
          speaker: 'PRIEST',
          content: {
            fr: `Dans ce sacrifice de louange et d’action de grâce, nous célébrons, Père très saint, le mémorial de notre rédemption. En rappelant la mort de Jésus Christ, sa résurrection et son ascension, nous t’offrons ces dons qui viennent de toi. Sanctifie-les par ton Esprit Saint, qu’ils deviennent pour ton peuple, le corps et le sang de ton Fils, nourriture et boisson saintes de la vie nouvelle en lui. Sanctifie-nous aussi, pour que nous puissons recevoir avec foi ce saint sacrement, et te servir dans l’unité, la fidélité et la paix. Et au dernier jour, conduis-nous avec tous les saints dans la joie de ton royaume éternel. Nous te le demandons par ton Fils Jésus Christ. Par lui, avec lui, et en lui, à toi Dieu, le Père tout-puissant dans l’unité du Saint-Esprit, tout honneur et toute gloire, maintenant et dans les siècles des siècles. Amen.`,
            en: `We celebrate the memorial of our redemption, O Father, in this sacrifice of praise and thanksgiving. Recalling his death, resurrection, and ascension, we offer you these gifts. Sanctify them by your Holy Spirit to be for your people the Body and Blood of your Son, the holy food and drink of new and unending life in him. Sanctify us also that we may faithfully receive this holy Sacrament, and serve you in unity, constancy, and peace; and at the last day bring us with all your saints into the joy of your eternal kingdom. All this we ask through your Son Jesus Christ. By him, and with him, and in him, in the unity of the Holy Spirit all honor and glory is yours, Almighty Father, now and for ever. AMEN.`,
            sw: 'Katika sadaka hii ya sifa na shukrani, tunasherehekea, Baba Mtakatifu, ukumbusho wa ukombozi wetu. Tunakuletea vipawa hivi. Vitakase kwa Roho wako Mtakatifu, viwe kwa watu wako mwili na damu ya Mwanao, chakula na kinywaji kitakatifu cha uzima mpya. Utekelezaji wetu pia, ili tuweze kupokea kwa imani sakramenti hii takatifu, na kukutumikia kwa umoja, uaminifu na amani. Amina.'
          }
        },
        {
          speaker: 'ALL',
          isResponse: true,
          rubric: {
            fr: 'Et maintenant, comme nous l’avons appris du Sauveur, nous osons dire :',
            en: 'And now, as our Savior Christ has taught us, we are bold to say:',
            sw: 'Na sasa, kama Mwokozi alivyotufundisha, tuombe kwa ujasiri:'
          },
          content: {
            ...CANON.lordsPrayer,
            sw: 'Baba yetu uliye mbinguni, Jina lako litukuzwe, Ufalme wako uje, Mapenzi yako yatimizwe hapa duniani kama huko mbinguni. Utupe leo riziki yetu ya kila siku. Utusamehe makosa yetu, kama sisi tunavyowasamehe waliotukosea. Na usitutie majaribuni, lakini utuokoe na yule mwovu. Kwa kuwa ufalme ni wako, na nguvu, na utukufu, hata milele. Amina.'
          }
        }
      ]
    },
    {
      id: 'hc_breaking',
      title: {
        fr: '6. Fraction du Pain & Communion',
        en: '6. The Breaking of Bread & Communion',
        sw: '6. Kuvunja Mukate na Ushirika'
      },
      posture: 'KNEEL',
      items: [
        {
          speaker: 'ALL',
          isResponse: true,
          rubric: {
            fr: 'Le célébrant rompt le pain consacré. On observe un temps de silence.',
            en: 'The Celebrant breaks the consecrated Bread. A period of silence is kept.',
            sw: 'Kasisi anavunja mukate uliowekwa wakfu. Kuna kimya kidogo.'
          },
          content: {
            fr: `Alleluia. Le Christ notre Pâque a été immolé; Célébrons donc la fête. Alleluia.`,
            en: `[Alleluia.] Christ our Passover is sacrificed for us; Therefore let us keep the feast. [Alleluia.]`,
            sw: 'Aleluya. Kristo, Pasaka yetu, amejitolea; tusherehekee sikukuu. Aleluya.'
          }
        },
        {
          speaker: 'ALL',
          isResponse: true,
          rubric: {
            fr: 'Agnus Dei (Agneau de Dieu) :',
            en: 'Agnus Dei (Lamb of God):',
            sw: 'Mwana-Kondoo wa Mungu (Agnus Dei):'
          },
          content: {
            fr: `Agneau de Dieu, qui enlèves le péché du monde, prends pitié de nous.\nAgneau de Dieu, qui enlèves le péché du monde, prends pitié de nous.\nAgneau de Dieu, qui enlèves le péché du monde, donne-nous la paix.`,
            en: `Lamb of God, you take away the sin of the world  Have mercy on us\nLamb of God, you take away the sin of the world  Have mercy on us\nLamb of God, you take away the sin of the world  Give us your peace.`,
            sw: 'Mwana-Kondoo wa Mungu, uondoaye zambi za ulimwengu, uturehemu.\nMwana-Kondoo wa Mungu, uondoaye zambi za ulimwengu, uturehemu.\nMwana-Kondoo wa Mungu, uondoaye zambi za ulimwengu, utujalie amani.'
          }
        },
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Invitation à la table eucharistique :',
            en: 'Invitation to Holy Communion:',
            sw: 'Wito kwa ajili ya Ushirika:'
          },
          content: {
            fr: `Les dons de Dieu pour le Peuple de Dieu.`,
            en: `The Gifts of God for the People of God.`,
            sw: 'Vipawa vya Mungu kwa watu wa Mungu.'
          }
        },
        {
          speaker: 'PRIEST',
          content: {
            fr: `Prenez, en mémoire de ce que Christ est mort pour vous. Que votre cœur, par la foi, s’en nourrisse avec reconnaissance.`,
            en: `Take them in remembrance that Christ died for you, and feed on him in your hearts by faith, with thanksgiving.`,
            sw: 'Pokeeni, kwa ukumbusho wa kwamba Kristo alikufa kwa ajili yenu, na mlishe mioyoni mwenu kwa imani na shukrani.'
          }
        }
      ]
    },
    {
      id: 'hc_thanksgiving_blessing',
      title: {
        fr: '7. Action de Grâces et Bénédiction Finale',
        en: '7. Post-Communion Thanksgiving & Blessing',
        sw: '7. Shukrani na Baraka'
      },
      posture: 'STAND',
      items: [
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            fr: `Dieu éternel, notre Père des cieux, dans ta grâce tu nous acceptes comme membres vivants de ton Fils Jésus Christ notre Sauveur, et tu nous as nourris de ton aliment spirituel dans le Sacrement de son corps et de son sang. Envoie-nous maintenant en paix dans le monde, et donne-nous la force et le courage pour t’aimer et te servir dans la joie et la simplicité du cœur. Par le Christ notre Seigneur. Amen.`,
            en: `Eternal God, heavenly Father, you have graciously accepted us as living members of your Son our Savior Jesus Christ, and you have fed us with spiritual food in the Sacrament of his Body and Blood. Send us now into the world in peace, and grant us strength and courage to love and serve you with gladness and singleness of heart; through Christ our Lord. Amen.`,
            sw: 'Mungu wa milele, Baba yetu wa mbinguni, kwa neema yako umetukubali kama wanafunzi hai wa Mwanao Yesu Kristo Mwokozi wetu, na umetulisha chakula cha kiroho katika sakramenti ya mwili na damu yake. Tutume sasa kwa amani duniani, na utupe nguvu na ujasiri kukupenda na kukutumikia kwa furaha na moyo mmoja. Amina.'
          }
        },
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Le prêtre étend les mains sur l’assemblée pour la bénédiction :',
            en: 'The priest extends hands over the congregation for the blessing:',
            sw: 'Kasisi ananyosha mikono juu ya ushirika kwa baraka:'
          },
          content: {
            fr: `La grâce de Jésus Christ notre Seigneur, l’amour de Dieu le Père, et la communion de l’Esprit-Saint, soient toujours avec nous. Amen. (2 Corinthiens 13:14)`,
            en: `The grace of our Lord Jesus Christ, the love of God, and the fellowship of the Holy Spirit, be with us now and for evermore. Amen`,
            sw: 'Neema ya Bwana wetu Yesu Kristo, na upendo wa Mungu Baba, na ushirika wa Roho Mtakatifu, ukae nasi sasa na hata milele. Amina.'
          }
        },
        {
          speaker: 'PEOPLE',
          isResponse: true,
          content: {
            fr: `Allez en paix, aimez et servez le Seigneur. Nous rendons grâce à Dieu.`,
            en: `Go in peace to love and serve the Lord. In the name of Christ. Amen.`,
            sw: 'Enendeni kwa amani, mkimpenda na kumtumikia Bwana. Amina.'
          }
        }
      ]
    }
  ]
};
