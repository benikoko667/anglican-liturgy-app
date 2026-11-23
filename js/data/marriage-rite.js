/**
 * Module Spécialisé : Rite du Mariage Chrétien (Ndoa)
 * Source : Kitabu Cha Sala Kwa Watu Wote (1998, p. 70-98) & Anglican Liturgy UX Slide 12
 */

export const MARRIAGE_RITE_DATA = {
  id: 'marriage_rite',
  title: {
    fr: 'Module Personnalisé : Bénédiction du Mariage (Ndoa)',
    en: 'Specialized Module: Solemnization of Holy Matrimony (Ndoa)',
    sw: 'Mpango Maalum: Ndoa Takatifu'
  },
  preface: {
    fr: 'Le saint mariage est une institution divine honorable, instituée par Dieu dans la création et sanctifiée par la présence du Christ aux noces de Cana.',
    en: 'Holy Matrimony is an honorable estate instituted of God in the time of innocence, adorned and beautified with his presence in Cana of Galilee.',
    sw: 'Ndoa Takatifu ni agano takatifu na la heshima lililoanzishwa na Mungu mwenyewe tangu uumbaji na kutukuzwa na Bwana Yesu kule Kana ya Galilaya.'
  },
  defaultNames: {
    groom: { fr: 'L\'Époux (Bwana Arusi)', en: 'The Groom', sw: 'Bwana Arusi' },
    bride: { fr: 'L\'Épouse (Bibi Arusi)', en: 'The Bride', sw: 'Bibi Arusi' }
  },
  consent: {
    title: { fr: 'Consentement Mutuel Public (Requis)', en: 'Mutual Public Consent (Required)', sw: 'Makubaliano Mbele ya Wote (Lazima)' },
    dialogue: [
      {
        speaker: 'PRIEST',
        fr: '[À l\'Époux] : Veux-tu prendre cette femme pour épouse légitime selon l\'ordonnance de Dieu, l\'aimer, la chérir, la respecter et lui rester fidèle dans la joie comme dans l\'épreuve ?',
        en: '[To the Groom]: Wilt thou have this woman to thy wedded wife, to live together after God\'s ordinance, love her, comfort her, honour and keep her in sickness and in health?',
        sw: '[Kwa Bwana Arusi]: Je! Unamkubali mwanamke huyu kuwa mkeo halali kulingana na sheria ya Mungu; kumpenda, kumtunza, kumheshimu na kuwa mwaminifu kwake katika shida na raha?'
      },
      {
        speaker: 'GROOM',
        isResponse: true,
        fr: 'Oui, je le veux, avec l\'aide de Dieu.',
        en: 'I will, by God’s help.',
        sw: 'Ndiyo, ninakubali, kwa msaada wa Mungu.'
      },
      {
        speaker: 'PRIEST',
        fr: '[À l\'Épouse] : Veux-tu prendre cet homme pour époux légitime selon l\'ordonnance de Dieu, l\'aimer, le chérir, le respecter et lui rester fidèle dans la joie comme dans l\'épreuve ?',
        en: '[To the Bride]: Wilt thou have this man to thy wedded husband, to live together after God\'s ordinance, love him, comfort him, honour and keep him in sickness and in health?',
        sw: '[Kwa Bibi Arusi]: Je! Unamkubali mwanamume huyu kuwa mumeo halali kulingana na sheria ya Mungu; kumpenda, kumtunza, kumheshimu na kuwa mwaminifu kwake katika shida na raha?'
      },
      {
        speaker: 'BRIDE',
        isResponse: true,
        fr: 'Oui, je le veux, avec l\'aide de Dieu.',
        en: 'I will, by God’s help.',
        sw: 'Ndiyo, ninakubali, kwa msaada wa Mungu.'
      }
    ]
  },
  vowsOptions: {
    repeat_line_by_line: {
      id: 'repeat_line_by_line',
      label: {
        fr: 'Répétition ligne par ligne (Mustari kwa mustari - Guidé par le célébrant)',
        en: 'Line-by-line repetition (Guided by minister)',
        sw: 'Kukariri mstari kwa mstari (Kiongozi akiongoza)'
      },
      groomVows: {
        fr: '« Moi... je te prends... pour mon épouse légitime... pour t\'avoir et te chérir... dès ce jour... dans la richesse comme dans la pauvreté... dans la santé comme dans la maladie... jusqu\'à ce que la mort nous sépare... selon la sainte loi de Dieu... et ceci est ma promesse solennelle. »',
        en: '“I... take thee... to my wedded wife... to have and to hold... from this day forward... for richer for poorer... in sickness and in health... till death us do part... according to God’s holy law... and thereto I plight thee my troth.”',
        sw: '« Mimi... ninakutwaa wewe... uwe mke wangu halali... kuwa nawe na kukutunza... tangu leo na kuendelea... katika utajiri na umaskini... katika ugonjwa na afya... mpaka kifo kitutenge... sawasawa na agano takatifu la Mungu... na hii ndiyo ahadi yangu. »'
      },
      brideVows: {
        fr: '« Moi... je te prends... pour mon époux légitime... pour t\'avoir et te chérir... dès ce jour... dans la richesse comme dans la pauvreté... dans la santé comme dans la maladie... jusqu\'à ce que la mort nous sépare... selon la sainte loi de Dieu... et ceci est ma promesse solennelle. »',
        en: '“I... take thee... to my wedded husband... to have and to hold... from this day forward... for richer for poorer... in sickness and in health... till death us do part... according to God’s holy law... and thereto I plight thee my troth.”',
        sw: '« Mimi... ninakutwaa wewe... uwe mume wangu halali... kuwa nawe na kukutunza... tangu leo na kuendelea... katika utajiri na umaskini... katika ugonjwa na afya... mpaka kifo kitutenge... sawasawa na agano takatifu la Mungu... na hii ndiyo ahadi yangu. »'
      }
    },
    autonomous_reading: {
      id: 'autonomous_reading',
      label: {
        fr: 'Lecture autonome continue par les conjoints',
        en: 'Continuous personal reading by spouses',
        sw: 'Kusoma mfululizo kwa ufasaha na maharusi wenyewe'
      },
      groomVows: {
        fr: 'Devant Dieu et devant cette assemblée, je te prends pour mon épouse légitime. Je m\'engage à t\'aimer, à te protéger et à te soutenir dans toutes les saisons de la vie, en restant fidèle à notre alliance conjugale dans la lumière du Christ.',
        en: 'Before God and this congregation, I take thee to be my wedded wife. I promise to love, protect, and cherish thee in every season of life, faithful to our holy covenant in Christ.',
        sw: 'Mbele za Mungu na mashahidi hawa wote, ninakutwaa kuwa mke wangu. Ninaahidi kukupenda, kukulinda na kusimama nawe katika kila hali, nikiwa mwaminifu kwa agano letu katika Kristo.'
      },
      brideVows: {
        fr: 'Devant Dieu et devant cette assemblée, je te prends pour mon époux légitime. Je m\'engage à t\'aimer, à te respecter et à marcher à tes côtés dans toutes les saisons de la vie, en restant fidèle à notre alliance conjugale dans la lumière du Christ.',
        en: 'Before God and this congregation, I take thee to be my wedded husband. I promise to love, honour, and walk beside thee in every season of life, faithful to our holy covenant in Christ.',
        sw: 'Mbele za Mungu na mashahidi hawa wote, ninakutwaa kuwa mume wangu. Ninaahidi kukupenda, kukuheshimu na kuandamana nawe katika kila hali, nikiwa mwaminifu kwa agano letu katika Kristo.'
      }
    }
  },
  symbolOptions: {
    standard_ring: {
      id: 'standard_ring',
      label: {
        fr: 'Anneau d\'alliance standard (Pete ya Ndoa)',
        en: 'Standard Wedding Ring (Pete)',
        sw: 'Pete ya Ndoa ya Kawaida'
      },
      formula: {
        fr: '« Avec cet anneau, je t\'épouse, symbole visible de notre amour indéfectible et de notre fidélité conjugale, au nom du Père, du Fils et du Saint-Esprit. Amen. »',
        en: '“With this ring I thee wed, a token of our unending love and holy fidelity, in the name of the Father, and of the Son, and of the Holy Ghost. Amen.”',
        sw: '« Kwa pete hii ninakuoa/ninakukubali, kama alama thabiti ya upendo wetu na uaminifu wetu, kwa Jina la Baba, na la Mwana, na la Roho Mtakatifu. Amina. »'
      }
    },
    customary_symbol: {
      id: 'customary_symbol',
      label: {
        fr: 'Symbole coutumier local intégré (Étoffe / Bracelet béni / Alama ya kimila)',
        en: 'Local customary token (Blessed sash / traditional symbol)',
        sw: 'Alama ya kimila iliyowekwa wakfu'
      },
      formula: {
        fr: '« Par ce gage béni issu de nos traditions et sanctifié par la Parole de Dieu, je scelle notre alliance pour toujours dans la présence de nos familles et de l\'Église, au nom du Père, du Fils et du Saint-Esprit. Amen. »',
        en: '“By this blessed token of our people, sanctified by the Word of God, I seal our covenant before our families and the Church, in the name of the Father, and of the Son, and of the Holy Ghost. Amen.”',
        sw: '« Kwa alama hii takatifu ya mila zetu iliyotakaswa na Neno la Mungu, ninafunga agano letu mbele ya jamaa zetu na mbele ya Kanisa, kwa Jina la Baba, na la Mwana, na la Roho Mtakatifu. Amina. »'
      }
    }
  },
  nuptialBlessing: {
    title: { fr: 'Bénédiction Nuptiale Sacerdotale', en: 'Nuptial Blessing', sw: 'Baraka ya Ndoa' },
    content: {
      fr: '« Que le Dieu d\'Abraham, d\'Isaac et de Jacob répande sa grâce abondante sur ce nouveau foyer ! Ce que Dieu a uni, que l\'homme ne le sépare point ! Et que la bénédiction de Dieu tout-puissant, le Père, le Fils et le Saint-Esprit, descende sur vous et y demeure à jamais. Amen ! »',
      en: '“God the Father, God the Son, God the Holy Ghost, bless, preserve, and keep you. Those whom God hath joined together let no man put asunder. The Lord mercifully with his favour look upon you and fill you with all spiritual benediction. Amen!”',
      sw: '« Mungu wa Ibrahimu, Isaka na Yakobo awamwagie baraka zake tele! Alichokiunganisha Mungu, mwanadamu asikitenganishe! Na baraka ya Mungu Mwenyezi, Baba, Mwana na Roho Mtakatifu, ikae nanyi daima. Amina! »'
    }
  }
};
