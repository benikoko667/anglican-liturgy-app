/**
 * Sainte Cène / Holy Communion / Ushirika Mutakatifu
 * Sources officielles : Culte Bilingue 2022 (p. 20-37) & Kitabu Cha Sala 1998 (p. 41-68)
 * Paroisse de la Trinité - Diocèse de Goma
 */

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
      posture: 'KNEEL', // À genoux
      items: [
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Le prêtre célébrant se tient à l’autel avec les assistants. Tous s’agenouillent pour la prière de préparation.',
            en: 'The celebrant priest stands at the altar with ministers. All kneel for the prayer of preparation.',
            sw: 'Kasisi mhudumu anasimama madhabahuni. Wote wanapiga magoti kwa unyenyekevu.'
          },
          dialogue: [
            {
              speaker: 'PRIEST',
              fr: 'La grâce de notre Seigneur Jésus-Christ, l’amour de Dieu le Père, et la communion du Saint-Esprit soient toujours avec vous.',
              en: 'The grace of our Lord Jesus Christ, the love of God, and the fellowship of the Holy Spirit be with you all.',
              sw: 'Neema ya Bwana wetu Yesu Kristo, na upendo wa Mungu, na ushirika wa Roho Mtakatifu uwe nanyi nyote.'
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
            fr: 'Dieu tout-puissant, à qui tous les cœurs sont ouverts, toutes les volontés connues, et devant qui aucun secret n’est caché : purifie les pensées de nos cœurs par l’inspiration de ton Saint-Esprit, afin que nous puissions t’aimer parfaitement et louer dignement ton saint Nom, par le Christ notre Seigneur. Amen.',
            en: 'Almighty God, unto whom all hearts be open, all desires known, and from whom no secrets are hid: cleanse the thoughts of our hearts by the inspiration of thy Holy Spirit, that we may perfectly love thee, and worthily magnify thy holy Name; through Christ our Lord. Amen.',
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
            fr: 'Le célébrant rappelle la Loi du Christ :',
            en: 'The celebrant rehearses the Law of Christ:',
            sw: 'Kasisi anasoma Amri ya Bwana Kristo:'
          },
          dialogue: [
            {
              speaker: 'PRIEST',
              fr: 'Écoutez ce que notre Seigneur Jésus-Christ a dit : « Tu aimeras le Seigneur ton Dieu de tout ton cœur, de toute ton âme et de toute ta pensée. C’est le premier et grand commandement. Et voici le second qui lui est semblable : Tu aimeras ton prochain comme toi-même. »',
              en: 'Hear what our Lord Jesus Christ saith: “Thou shalt love the Lord thy God with all thy heart, and with all thy soul, and with all thy mind. This is the first and great commandment. And the second is like unto it: Thou shalt love thy neighbour as thyself.”',
              sw: 'Sikilizeni aliyoyasema Bwana wetu Yesu Kristo: « Mpende Bwana Mungu wako kwa moyo wako wote, na kwa roho yako yote, na kwa akili zako zote. Hii ndiyo amri ya kwanza na iliyo kuu. Na ya pili yafanana nayo: Mpende jirani yako kama nafsi yako. »'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Seigneur, aie pitié de nous, et écris toutes ces lois dans nos cœurs.',
              en: 'Lord, have mercy upon us, and incline our hearts to keep this law.',
              sw: 'Ee Bwana uturehemu, na uziandike sheria hizi zote ndani ya mioyo yetu.'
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
      posture: 'STAND', // Debout
      items: [
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            fr: 'Nous croyons en un seul Dieu, le Père tout-puissant, créateur du ciel et de la terre, de l’univers visible et invisible. Nous croyons en un seul Seigneur, Jésus-Christ, le Fils unique de Dieu, né du Père avant tous les siècles : Dieu né de Dieu, lumière née de la lumière, vrai Dieu né du vrai Dieu, engendré non pas créé, de même nature que le Père ; et par lui tout a été fait. Pour nous les hommes, et pour notre salut, il descendit du ciel ; par l’Esprit Saint, il a pris chair de la Vierge Marie, et s’est fait homme. Crucifié pour nous sous Ponce Pilate, il souffrit sa passion et fut mis au tombeau. Il ressuscita le troisième jour, conformément aux Écritures, et il monta au ciel ; il est assis à la droite du Père. Il reviendra dans la gloire, pour juger les vivants et les morts ; et son règne n’aura pas de fin. Nous croyons en l’Esprit Saint, qui est Seigneur et qui donne la vie ; il procède du Père et du Fils. Avec le Père et le Fils, il reçoit même adoration et même gloire ; il a parlé par les prophètes. Nous croyons en l’Église, une, sainte, catholique et apostolique. Nous reconnaissons un seul baptême pour le pardon des péchés. Nous attendons la résurrection des morts, et la vie du monde à venir. Amen.',
            en: 'We believe in one God, the Father Almighty, maker of heaven and earth, and of all things visible and invisible. And in one Lord Jesus Christ, the only-begotten Son of God, begotten of his Father before all worlds, God of God, Light of Light, very God of very God, begotten, not made, being of one substance with the Father, by whom all things were made; who for us men and for our salvation came down from heaven, and was incarnate by the Holy Ghost of the Virgin Mary, and was made man; and was crucified also for us under Pontius Pilate; he suffered and was buried; and the third day he rose again according to the Scriptures, and ascended into heaven, and sitteth on the right hand of the Father; and he shall come again, with glory, to judge both the quick and the dead; whose kingdom shall have no end. And we believe in the Holy Ghost, the Lord and giver of life, who proceedeth from the Father and the Son, who with the Father and the Son together is worshipped and glorified, who spake by the prophets. And we believe one holy catholic and apostolic Church. We acknowledge one baptism for the remission of sins; and we look for the resurrection of the dead, and the life of the world to come. Amen.',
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
            fr: 'Le célébrant invite l’assemblée à la réconciliation et au partage du signe de paix.',
            en: 'The priest invites the congregation to reconciliation and the sign of peace.',
            sw: 'Kasisi anakaribisha ushirika wote kupeana salama ya amani ya Kristo.'
          },
          dialogue: [
            {
              speaker: 'PRIEST',
              fr: 'La paix du Seigneur soit toujours avec vous !',
              en: 'The peace of the Lord be always with you!',
              sw: 'Amani ya Bwana iwe nanyi daima!'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Et avec ton esprit. Partageons la paix du Christ.',
              en: 'And also with you. Let us offer one another a sign of peace.',
              sw: 'Awe na roho yako pia. Tupeane salama ya Bwana.'
            }
          ]
        }
      ]
    },
    {
      id: 'hc_eucharistic_prayer',
      title: {
        fr: '5. La Grande Prière Eucharistique',
        en: '5. The Eucharistic Prayer',
        sw: '5. Ombi Kuu la Kushukuru'
      },
      posture: 'STAND', // ou KNEEL pour la consécration
      items: [
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Sursum Corda. Le prêtre se tourne vers l’autel en levant les mains.',
            en: 'Sursum Corda. The priest faces the altar, lifting hands.',
            sw: 'Kasisi anaelekea madhabahuni na kuinua mikono yake.'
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
              fr: 'Élevons notre cœur !',
              en: 'Lift up your hearts!',
              sw: 'Muinulie mioyo yenu juu!'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Nous le tournons vers le Seigneur !',
              en: 'We lift them up to the Lord!',
              sw: 'Tunaimwinulia Bwana!'
            },
            {
              speaker: 'PRIEST',
              fr: 'Rendons grâces au Seigneur notre Dieu !',
              en: 'Let us give thanks to the Lord our God!',
              sw: 'Tumshukuru Bwana Mungu wetu!'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Cela est digne et juste.',
              en: 'It is right and good so to do.',
              sw: 'Yafaa tena ni haki.'
            }
          ]
        },
        {
          speaker: 'PRIEST',
          content: {
            fr: 'Vraiment, il est digne et juste, c’est notre devoir et notre joie, de te rendre grâces en tout temps et en tout lieu, Père très saint, Seigneur de l’univers, Dieu tout-puissant et éternel...',
            en: 'It is very meet, right, and our bounden duty, that we should at all times, and in all places, give thanks unto thee, O Lord, holy Father, almighty, everlasting God...',
            sw: 'Hakika yafaa, ni haki na wajibu wetu, kukushukuru wewe kila wakati na kila mahali, Ee Bwana, Baba Mtakatifu, Mungu Mwenyezi wa milele...'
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
            fr: 'Saint, Saint, Saint, le Seigneur, Dieu de l’univers ! Le ciel et la terre sont remplis de ta gloire ! Hosanna au plus haut des cieux ! Béni soit celui qui vient au nom du Seigneur ! Hosanna au plus haut des cieux !',
            en: 'Holy, Holy, Holy, Lord God of hosts, heaven and earth are full of thy glory: Glory be to thee, O Lord most High! Blessed is he that cometh in the name of the Lord. Hosanna in the highest!',
            sw: 'Mtakatifu, Mtakatifu, Mtakatifu, Bwana Mungu wa majeshi, mbingu na dunia zimejaa utukufu wako! Hosana juu mbinguni! Amebarikiwa anayekuja kwa jina la Bwana! Hosana juu mbinguni!'
          }
        },
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'RÉCIT DE L\'INSTITUTION & GESTES MANUELS CANONIQUES (Rubriques d\'autel strictes en rouge) : [Ici le célébrant prend le pain entre ses mains]',
            en: 'WORDS OF INSTITUTION & MANUAL ACTS: [Here the celebrant takes the paten/bread into their hands]',
            sw: 'MAAGIZO YA KANUNI YA KASISI: [Hapa Kasisi anachukua mukate mikononi mwake]'
          },
          content: {
            fr: 'La nuit même où il fut livré, notre Seigneur Jésus-Christ prit du pain ; et après avoir rendu grâces, il le rompit et le donna à ses disciples, en disant : « Prenez, mangez ; ceci est mon corps, livré pour vous. Faites ceci en mémoire de moi. »',
            en: 'In the same night that he was betrayed, took Bread; and when he had given thanks, he brake it, and gave it to his disciples, saying: “Take, eat; this is my Body which is given for you: Do this in remembrance of me.”',
            sw: 'Usiku ule ule aliotolewa, alitwaa mukate; na baada ya kushukuru, akaumega, akawapa wanafunzi wake, akisema: « Twaeni, mle; huu ndio mwili wangu unaotolewa kwa ajili yenu. Fanyeni hivi kwa ukumbusho wangu. »'
          }
        },
        {
          speaker: 'PRIEST',
          rubric: {
            fr: '[Ici le prêtre pose la main sur la coupe du vin]',
            en: '[Here the priest touches/takes the chalice into their hands]',
            sw: '[Hapa Kasisi anashika kikombe cha divai]'
          },
          content: {
            fr: 'De même, après le repas, il prit la coupe ; et après avoir rendu grâces, il la leur donna en disant : « Buvez-en tous ; car ceci est mon sang, le sang de la nouvelle alliance, versé pour vous et pour la multitude, pour le pardon des péchés. Faites ceci, toutes les fois que vous en boirez, en mémoire de moi. »',
            en: 'Likewise after supper he took the Cup; and when he had given thanks, he gave it to them, saying: “Drink ye all of this; for this is my Blood of the New Testament, which is shed for you and for many for the remission of sins: Do this, as oft as ye shall drink it, in remembrance of me.”',
            sw: 'Vivyo hivyo baada ya chakula cha jioni alitwaa kikombe; na baada ya kushukuru, akawapa akisema: « Nyweni nyote katika hiki; maana hii ndiyo damu yangu ya agano jipya, inayomwagika kwa ajili yenu na ya wengi kwa msamaha wa zambi. Fanyeni hivi, kila mnapokunywa, kwa ukumbusho wangu. »'
          }
        },
        {
          speaker: 'LEADER',
          content: {
            fr: 'Proclamons le mystère de la foi :',
            en: 'Let us proclaim the mystery of faith:',
            sw: 'Tangazeni fumbo la imani:'
          }
        },
        {
          speaker: 'ALL',
          isResponse: true,
          content: {
            fr: 'Christ est mort ! Christ est ressuscité ! Christ reviendra !',
            en: 'Christ has died! Christ is risen! Christ will come again!',
            sw: 'Kristo amekufa! Kristo amefufuka! Kristo atarudi tena!'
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
          speaker: 'PRIEST',
          rubric: {
            fr: '[Le prêtre rompt solennellement le pain consacré]',
            en: '[The priest breaks the consecrated bread]',
            sw: '[Kasisi anavunja mukate uliowekwa wakfu]'
          },
          dialogue: [
            {
              speaker: 'PRIEST',
              fr: 'Le pain que nous rompons est la communion au corps du Christ.',
              en: 'The bread which we break, is it not the communion of the body of Christ?',
              sw: 'Mukate tunaouvunja, je! Si ushirika wa mwili wa Kristo?'
            },
            {
              speaker: 'PEOPLE',
              isResponse: true,
              fr: 'Bien que nous soyons nombreux, nous formons un seul corps, car nous participons tous à ce même pain.',
              en: 'Though we are many, we are one body, because we all share in one bread.',
              sw: 'Ijapokuwa sisi tu wengi, tu mwili mmoja, kwa maana sisi sote tunashiriki mukate huo mmoja.'
            }
          ]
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
            fr: 'Agneau de Dieu, qui enlèves le péché du monde, prends pitié de nous.\nAgneau de Dieu, qui enlèves le péché du monde, prends pitié de nous.\nAgneau de Dieu, qui enlèves le péché du monde, donne-nous la paix.',
            en: 'O Lamb of God, that takest away the sins of the world: have mercy upon us.\nO Lamb of God, that takest away the sins of the world: have mercy upon us.\nO Lamb of God, that takest away the sins of the world: grant us thy peace.',
            sw: 'Mwana-Kondoo wa Mungu, uondoaye zambi za ulimwengu, uturehemu.\nMwana-Kondoo wa Mungu, uondoaye zambi za ulimwengu, uturehemu.\nMwana-Kondoo wa Mungu, uondoaye zambi za ulimwengu, utujalie amani.'
          }
        },
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Invitation des fidèles à la table eucharistique :',
            en: 'Invitation to Holy Communion:',
            sw: 'Wito kwa ajili ya Ushirika:'
          },
          content: {
            fr: 'Voici l’Agneau de Dieu qui ôte le péché du monde. Approchez avec respect et foi : prenez le corps du Seigneur Jésus-Christ livré pour vous, et buvez son sang versé pour la vie éternelle.',
            en: 'Draw near with faith. Receive the body of our Lord Jesus Christ which he gave for you, and feed on him in your hearts by faith with thanksgiving.',
            sw: 'Tazama Mwana-Kondoo wa Mungu aondoaye zambi za ulimwengu. Karibuni kwa imani. Pokeeni mwili wa Bwana wetu Yesu Kristo aliyetolewa kwa ajili yenu, na damu yake iliyomwagika kwa uzima wa milele.'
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
            fr: 'Père tout-puissant, nous te remercions de nous avoir nourris du corps et du sang précieux de ton Fils Jésus-Christ. Envoie-nous maintenant dans la force de ton Esprit, pour vivre et témoigner à ta louange et à ta gloire. Amen.',
            en: 'Almighty and everliving God, we thank you for feeding us with the spiritual food of the most precious Body and Blood of your Son our Savior Jesus Christ. Send us out in the power of your Spirit to live and work to your praise and glory. Amen.',
            sw: 'Baba Mwenyezi, tunakushukuru kwa kutulisha chakula cha kiroho cha Mwili na Damu ya Mwanao Yesu Kristo Mwokozi wetu. Ututume sasa katika nguvu ya Roho wako ili tuishi na kutenda kwa sifa na utukufu wako. Amina.'
          }
        },
        {
          speaker: 'PRIEST',
          rubric: {
            fr: 'Le prêtre célébrant étend les mains sur l’assemblée pour la Bénédiction Pontificale ou Pastorale :',
            en: 'The priest extends hands over the congregation for the solemn blessing:',
            sw: 'Kasisi ananyosha mikono juu ya ushirika kwa ajili ya Baraka Kuu:'
          },
          content: {
            fr: 'Et la bénédiction de Dieu tout-puissant, le Père, le Fils, et le Saint-Esprit, soit avec vous et demeure avec vous pour toujours.',
            en: 'And the blessing of God Almighty, the Father, the Son, and the Holy Spirit, be upon you and remain with you always.',
            sw: 'Na baraka ya Mungu Mwenyezi, Baba, Mwana na Roho Mtakatifu, ikae nanyi na kubaki nanyi daima.'
          }
        },
        {
          speaker: 'PEOPLE',
          isResponse: true,
          content: {
            fr: 'Amen ! Allez dans la joie et la paix du Seigneur ressuscité !',
            en: 'Amen! Go forth in the peace of Christ!',
            sw: 'Amina! Enendeni kwa furaha na amani ya Bwana aliyefufuka!'
          }
        }
      ]
    }
  ]
};
