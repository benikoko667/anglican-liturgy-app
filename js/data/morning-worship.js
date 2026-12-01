/**
 * Culte du Matin / Morning Worship / Sala ya Asubui
 * Sources officielles :
 *  - Culte Bilingue, Diocèse de Goma, 2022 (usage local)
 *  - Book of Common Prayer 2006 / Livre de la Prière Commune 2016 (EAC)
 *
 * Règle appliquée : chaque texte récité est complet et possède une colonne FR
 * et une colonne EN recopiées des livres. Les versions A (première formule
 * proposée) sont retenues en priorité. Aucun passage n'est tronqué avec «...».
 * Le swahili reste une translation de ces textes, jamais une source.
 */

import { CANONICAL_PRAYERS as CANON } from './canonical-prayers.js';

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
      posture: 'STAND',
      items: [
        {
          speaker: 'LEADER',
          roleSpecific: false,
          rubric: {
            fr: 'L’assemblée est debout. L’officiant salue le peuple.',
            en: 'The people stand. The minister greets the congregation.',
            sw: 'Watu wanasimama. Kiongozi anawasalimu.'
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
              fr: 'Béni soit Dieu, le Père, le Fils et le Saint-Esprit.',
              en: 'Blessed be God: Father, Son, and Holy Spirit.',
              sw: 'Mbarikiwe Mungu, Baba, Mwana na Roho Mtakatifu.'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Béni soit son règne, maintenant et à jamais. Amen.',
              en: 'And blessed be his kingdom, now and for ever. Amen.',
              sw: 'Mbarikiwe ufalme wake, sasa na hata milele. Amina.'
            }
          ]
        },
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            fr: 'Voici le jour que fit le Seigneur, qu’il soit pour nous jour de fête et de joie ! Psaume (118:24)',
            en: 'I will say this is the day that the Lord has made: I will rejoice for He has made me glad.',
            sw: 'Hii ndiyo siku aliyoifanya Bwana; tunaishangilia na kuifurahia!'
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
      posture: 'KNEEL',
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
            ...CANON.confessionInvitation,
            sw: 'Basi tukaribie kwa moyo wa kweli katika uthabiti wa imani, tukitubu na kuziungama zambi zetu mbele ya Mungu Baba yetu:'
          }
        },
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            ...CANON.confessionPeople,
            sw: 'Mungu Mwenyezi, Baba wa rehema, tumepotoka na kuziacha njia zako kama kondoo waliopotea. Tumefuata tamaa za mioyo yetu. Tumeasi maagizo yako matakatifu kwa mawazo, maneno na matendo, kwa mambo tuliyoyafanya na yale tuliyoacha kuyafanya. Uturehemu, Ee Bwana, kwa ajili ya Mwanao Yesu Kristo; tusamehe yote yaliyopita, utuwezeshe kukutumikia kwa maisha mapya kwa utukufu wa jina lako takatifu. Amina.'
          }
        },
        {
          speaker: 'ABSOLUTION_BRANCH',
          isAbsolution: true,
          rubric: {
            fr: 'Différence canonique selon le rôle : le prêtre prononce le pardon au nom du Christ (« vous ») ; un diacre ou un laïc prie pour l’absolution commune (« nous »).',
            en: 'Canonical role distinction: the priest pronounces absolution ("you"); a deacon or lay leader prays for common absolution ("us").',
            sw: 'Agizo la kipekee: kasisi anatangaza msamaha kwa mamlaka ("ninyi"); diakoni au msomaji anaomba msamaha pamoja na wote ("sisi").'
          },
          priestVariant: {
            speaker: 'PRIEST',
            speakerTitle: { fr: 'Le Prêtre / L’Évêque', en: 'The Priest / Bishop', sw: 'Kasisi / Askofu' },
            ...CANON.absolutionPriest,
            sw: 'Mungu Mwenyezi, anayewasamehe wote wanaotubu kwa moyo wa kweli, awarehemu, awasamehe na kuwaokoa katika zambi zenu zote; awatie nguvu katika wema wote, na kuwafikisha kwenye uzima wa milele, kwa njia ya Yesu Kristo Bwana wetu.'
          },
          layLeaderVariant: {
            speaker: 'LAY_LEADER',
            speakerTitle: { fr: 'Diacre / Officiant Laïc', en: 'Deacon / Lay Officiant', sw: 'Diakoni / Kiongozi Mlei' },
            ...CANON.absolutionLay,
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
        fr: '3. Cantique de Louange (Gloria — version A)',
        en: '3. Praise (Gloria — Version A)',
        sw: '3. Wimbo wa Utukufu (Utukufu — toleo A)'
      },
      posture: 'STAND',
      conditionalNote: {
        fr: 'Version A du Gloria, première formule proposée par le livre. Aucune formule tronquée n’est utilisée.',
        en: 'Version A of the Gloria, the first form given in the book. No truncated form is used.',
        sw: 'Toleo A la Utukufu, sura ya kwanza iliyotolewa na kitabu. Hakuna sura iliyokatwa inayotumiwa.'
      },
      items: [
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            ...CANON.gloria,
            sw: 'Utukufu kwa Mungu juu mbinguni, na amani duniani kwa watu aliowapenda! Tunakusifu, tunakuhimidi, tunakuabudu, tunakutukuza, tunakushukuru kwa ajili ya utukufu wako mkuu, Ee Bwana Mungu, Mfalme wa mbinguni, Mungu Baba Mwenyezi. Ee Bwana Yesu Kristo, Mwana wa pekee wa Baba, Mwana-Kondoo wa Mungu, uondoaye zambi za ulimwengu, pokea ombi letu. Wewe uliyeketi mkono wa kuume wa Baba, uturehemu. Kwa kuwa wewe peke yako u Mtakatifu, wewe peke yako u Bwana, wewe peke yako u Aliye Juu, Yesu Kristo, pamoja na Roho Mtakatifu, katika utukufu wa Mungu Baba. Amina!'
          }
        }
      ]
    },
    {
      id: 'mw_readings',
      title: {
        fr: '4. Ministère de la Parole (Lectures)',
        en: '4. Ministry of the Word (Readings)',
        sw: '4. Huduma ya Neno (Masomo ya Biblia)'
      },
      posture: 'SIT',
      items: [
        {
          speaker: 'READER',
          roleSpecific: false,
          rubric: {
            fr: 'L’assemblée s’assied. Aucun texte biblique n’est abrégé : le lecteur annonce la lecture et la conclut par la formule du livre.',
            en: 'The congregation sits. No scripture text is abbreviated: the reader announces the reading and concludes with the book’s form.',
            sw: 'Watu wote wanakaa chini. Hakuna somo la Biblia linalokatwa; msomaji anaritangaza na kulimaliza kwa maneno ya kitabu.'
          },
          dialogue: [
            {
              speaker: 'READER',
              fr: 'Lecture de__________.',
              en: 'The Old Testament reading is taken from …, chapter… beginning at verse....',
              sw: 'Somo linatoka katika Agano la Kale, sura ya …, kuanzia mstari wa ….'
            },
            {
              speaker: 'READER',
              fr: 'Parole du Seigneur.',
              en: 'This is the word of the Lord',
              sw: 'Hili ndilo Neno la Bwana.'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Nous rendons grâce à Dieu.',
              en: 'Alleluia, Praise be to God',
              sw: 'Tumshukuru Mungu.'
            }
          ]
        },
        {
          speaker: 'READER',
          roleSpecific: false,
          rubric: {
            fr: 'Tous se lèvent pour l’Évangile.',
            en: 'All stand for the Gospel.',
            sw: 'Watu wote wanasimama kwa ajili ya Injili.'
          },
          dialogue: [
            {
              speaker: 'READER',
              fr: 'Evangile de Jésus Christ, selon__________.',
              en: 'We stand to hear the good news of our salvation, as it is written in the Gospel according to Saint…, chapter…, beginning to read at verse…',
              sw: 'Injili ya Yesu Kristo, kama ilivyoandikwa na Mtakatifu …, sura ya …, kuanzia mstari wa ….'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Gloire à Toi, Seigneur.',
              en: 'Glory to you, Lord Christ.',
              sw: 'Utukufu uwe kwako, Ee Bwana!'
            },
            {
              speaker: 'READER',
              fr: 'Evangile du Seigneur. (ou bien: Acclamons la Parole de Dieu.)',
              en: 'This is the Gospel of Christ',
              sw: 'Hii ndiyo Injili ya Bwana.'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Louange à toi, Seigneur Jésus !',
              en: 'Alleluia. Praise be to Christ our Saviour.',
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
      posture: 'STAND',
      items: [
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            ...CANON.apostlesCreed,
            sw: 'Namwamini Mungu Baba Mwenyezi, Muumba wa mbingu na dunia. Na Yesu Kristo, Mwanawe wa pekee, Bwana wetu; aliyetungwa mimba kwa uwezo wa Roho Mtakatifu, akazaliwa na Bikira Maria; akateswa chini ya Pontio Pilato, akasulubiwa, akafa, akazikwa; akashuka kuzimu; siku ya tatu akafufuka katika wafu; akapaa mbinguni, ameketi mkono wa kuume wa Mungu Baba Mwenyezi; kutoka huko atakuja kuwahukumu walio hai na wafu. Namwamini Roho Mtakatifu; Kanisa Takatifu lililo moja popote; ushirika wa watakatifu; msamaha wa zambi; ufufuko wa mwili; na uzima wa milele. Amina.'
          }
        }
      ]
    },
    {
      id: 'mw_intercessions',
      title: {
        fr: '6. Intercession (série A)',
        en: '6. Intercessions (Series A)',
        sw: '6. Maombi ya Maombezi (toleo A)'
      },
      posture: 'KNEEL',
      items: [
        {
          speaker: 'LEADER',
          roleSpecific: false,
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
              fr: 'Prions le Seigneur.',
              en: 'Let us pray.',
              sw: 'Tuombe Bwana.'
            },
            {
              speaker: 'LEADER',
              fr: 'Fais-nous voir, Seigneur, ton amour,',
              en: 'Show us your mercy, O lord;',
              sw: 'Utuonyeshe, Bwana, rehema yako;'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Et donne-nous ton salut.',
              en: 'and grant us your salvation.',
              sw: 'na utupe wokovu wako.'
            },
            {
              speaker: 'LEADER',
              fr: 'Revêts tes prêtres de justice,',
              en: 'O lord, guide our president;',
              sw: 'Ee Bwana, uongoze rais wetu;'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Que tes fidèles crient de joie.',
              en: 'and give him your wisdom and justice.',
              sw: 'na umpe hekima na haki yako.'
            },
            {
              speaker: 'LEADER',
              fr: 'Donne la paix, Seigneur, à toute la création,',
              en: 'May your ministers serve you faithfully;',
              sw: 'Watumishi wako wakutumikie kwa uaminifu;'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Toi seul peux nous donner de vivre en sûreté.',
              en: 'and your royal people joyfully.',
              sw: 'na watu wako wafurahie kutumika.'
            },
            {
              speaker: 'LEADER',
              fr: 'Seigneur, sois le gardien de cette nation,',
              en: 'In the valley of the shadow of death;',
              sw: 'Katika bonde la kivuli cha mauti;'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Et guide-nous dans les voies de la justice et de la vérité.',
              en: 'protect us with your rod and staff.',
              sw: 'utulinde kwa fimbo na mkono wako.'
            },
            {
              speaker: 'LEADER',
              fr: 'Que ton chemin soit connu sur la terre,',
              en: 'Like trees planted by the waterside;',
              sw: 'Kama miti iliyopandwa kando ya maji;'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Et ton salut parmi toutes les nations.',
              en: 'grant us the fruit of your spirit.',
              sw: 'utupe matunda ya Roho wako.'
            },
            {
              speaker: 'LEADER',
              fr: 'Que le pauvre ne soit pas oublié pour toujours,',
              en: 'Send us out as the salt of the earth;',
              sw: 'Tutume kama chumvi ya dunia;'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Que jamais ne périsse l’espoir des malheureux.',
              en: 'and as the light of the world.',
              sw: 'na kama nuru ya ulimwengu.'
            },
            {
              speaker: 'LEADER',
              fr: 'Créé en nous un cœur pur, O Dieu,',
              en: 'May the earth be filled with your glory;',
              sw: 'Dunia ijae utukufu wako;'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Que ton Saint-Esprit nous soutienne.',
              en: 'as the waters cover the sea.',
              sw: 'kama maji yanavyofunika bahari.'
            }
          ]
        },
        {
          speaker: 'ALL',
          isResponse: true,
          rubric: {
            fr: 'Et maintenant, comme nous l’avons appris du Sauveur, nous osons dire :',
            en: 'As our saviour taught us, we are bold to pray:',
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
      id: 'mw_blessing',
      title: {
        fr: '7. Bénédiction Pastorale et Renvoi',
        en: '7. Blessing & Dismissal',
        sw: '7. Baraka na Kuagana'
      },
      posture: 'STAND',
      items: [
        {
          speaker: 'BLESSING_BRANCH',
          rubric: {
            fr: 'En présence d’un prêtre ou de l’évêque, la bénédiction est donnée. Un laïc conclut par la grâce de 2 Corinthiens 13:14.',
            en: 'In the presence of a priest or bishop, the blessing is given. A lay person concludes with the grace of 2 Corinthians 13:14.',
            sw: 'Mbele ya kasisi au askofu, baraka inatolewa. Kiongozi mlei anamalizia kwa neema ya 2 Wakorintho 13:14.'
          },
          priestVariant: {
            speaker: 'PRIEST',
            fr: 'Que le Dieu de l’espérance nous comble de joie et de paix, afin que nous débordions d’espérance par la puissance de l’Esprit-Saint. Amen. Romains (15:13)',
            en: 'May the God and father of our Lord Jesus Christ fill you with all joy and peace in believing, that by the power of the Holy Spirit, you may abound in hope: And the blessing of God almighty, the Father, the Son and the Holy Spirit, be among you and remain with you always. Amen',
            sw: 'Mungu wa tumaini awajaze furaha na amani, ili mzidi kuwa na tumaini kwa nguvu ya Roho Mtakatifu. Amina.'
          },
          layLeaderVariant: {
            speaker: 'LAY_LEADER',
            fr: 'La grâce de Jésus Christ notre Seigneur, l’amour de Dieu le Père, et la communion de l’Esprit-Saint, soient toujours avec nous. Amen. (2 Corinthiens 13:14)',
            en: 'The grace of our Lord Jesus Christ, the love of God, and the fellowship of the Holy Spirit, be with us now and for evermore. Amen',
            sw: 'Neema ya Bwana wetu Yesu Kristo, na upendo wa Mungu Baba, na ushirika wa Roho Mtakatifu, ukae nasi sasa na hata milele. Amina.'
          },
          response: {
            speaker: 'PEOPLE',
            isResponse: true,
            fr: 'Allez en paix, aimez et servez le Seigneur. Nous rendons grâce à Dieu.',
            en: 'Go in peace to love and serve the Lord. In the name of Christ. Amen.',
            sw: 'Enendeni kwa amani, mkimpenda na kumtumikia Bwana. Amina.'
          }
        }
      ]
    }
  ]
};
