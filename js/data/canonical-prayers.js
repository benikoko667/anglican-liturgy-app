/**
 * Textes canoniques — SOURCE OFFICIELLE UNIQUE.
 *
 * Les champs `fr` et `en` sont recopiés MOT POUR MOT du livre du Diocèse :
 *   « Culte Bilingue — Service of the Word et Sainte Cène, 2022 ».
 * Le swahili n'est PAS une source : il reste dans les fichiers de culte et
 * traduit ces textes. Aucun champ FR/EN ne doit être réécrit à partir du SW.
 *
 * Les deux colonnes du livre ne sont pas des traductions l'une de l'autre :
 * la liturgie anglaise et la liturgie française ont leurs propres formules.
 * Elles sont donc conservées telles quelles, sans harmonisation.
 *
 * Correction signalée : le livre imprimé porte « Il précède du Père et du Fils »
 * (p. 34) ; la forme canonique « Il procède du Père et du Fils » est utilisée ici.
 */

const SOURCE = 'Culte Bilingue — Service of the Word et Sainte Cène, Diocèse de Goma, 2022';

export const CANONICAL_PRAYERS = {
  /** Invitation à la confession — livre p. 5 (EN) / p. 14 (FR). */
  confessionInvitation: {
    source: SOURCE,
    reference: 'p. 5 (EN) / p. 14 (FR)',
    fr: 'Frères et sœurs bien-aimés, nous voici rassemblés en présence du Dieu tout-puissant, notre Père du ciel, pour proclamer sa louange, entendre sa Parole sainte et lui demander pour nous-mêmes et pour les autres ce qui est nécessaire à la vie et au salut. Pour nous préparer de cœur comme d’esprit à l’adorer, agenouillons-nous en silence et, d’un cœur docile et pénitent, confessons nos péchés, pour que dans sa bonté infinie et sa miséricorde, il nous accorde le pardon.',
    en: 'If we say we have no sin we deceive ourselves and the truth is not in us. If we confess our sins, in repentance and trust, God is faithful and just, and will forgive us our sins. So, let us confess them to our Father.'
  },

  /** Confession de l'assemblée — livre p. 5 (EN) / p. 14 (FR). */
  confessionPeople: {
    source: SOURCE,
    reference: 'p. 5 (EN) / p. 14 (FR)',
    fr: 'Dieu de miséricorde, nous confessons que nous avons péché contre toi, en pensée, en parole et en acte, par ce que nous avons fait et ce que nous avons omis de faire. Nous ne t’avons pas aimé de tout notre cœur, nous n’avons pas aimé notre prochain comme nous-mêmes. Nous regrettons sincèrement ces fautes, humblement nous nous en repentons. Pour l’amour de ton Fils Jésus Christ, prends pitié de nous et pardonne-nous ; alors ta volonté fera notre joie et nous pourrons marcher sur tes chemins pour la gloire de ton Nom. Amen.',
    en: 'Eternal Father, God of our ancestors, before your power all things tremble but through your son, we approach your throne. We have done wrong and neglected to do right; our sins weigh heavily on our hearts: Lord have mercy, count them not against us. Grant us the joy of forgiveness and lighten our hearts with the glory of Christ, who died and rose again for us. Amen'
  },

  /** Absolution prononcée par le prêtre — livre p. 5 (EN) / p. 14 (FR). */
  absolutionPriest: {
    source: SOURCE,
    reference: 'p. 5 (EN) / p. 14 (FR)',
    fr: 'Que le Dieu tout-puissant vous fasse miséricorde, qu’il vous pardonne vos péchés, par Jésus Christ notre Seigneur ; qu’il vous affermisse en tout bien et, par la puissance de l’Esprit-Saint, qu’il vous garde pour la vie éternelle. Amen.',
    en: 'May the Father of all mercies cleanse you from your sins, and restore you in His image to the praise and glory of His name, through Jesus Christ our Lord. Amen'
  },

  /**
   * Absolution par un diacre ou un laïc — livre p. 5 (EN) / p. 14 (FR).
   * En français, le livre prescrit explicitement de remplacer « vous/nos »
   * par « nous/nos » ; ce n'est pas une traduction ni une réécriture.
   */
  absolutionLay: {
    source: SOURCE,
    reference: 'p. 5 (EN) / p. 14 (FR, substitution « nous » à « vous »)',
    fr: 'Que le Dieu tout-puissant nous fasse miséricorde, qu’il nous pardonne nos péchés, par Jésus Christ notre Seigneur ; qu’il nous affermisse en tout bien et, par la puissance de l’Esprit-Saint, qu’il nous garde pour la vie éternelle. Amen.',
    en: 'Lord of mercy, grant us your pardon and peace; that cleansed from our sins and with peace in our hearts, we may be free to serve you; through Jesus Christ our Lord. Amen'
  },

  /** Symbole des Apôtres — livre p. 7 (EN) / p. 16 (FR). */
  apostlesCreed: {
    source: SOURCE,
    reference: 'p. 7 (EN) / p. 16 (FR)',
    fr: 'Je crois en Dieu, le Père tout-puissant, créateur du ciel et de la terre. Et en Jésus Christ, son Fils unique, notre Seigneur, qui a été conçu du Saint-Esprit, est né de la Vierge Marie, a souffert sous Ponce Pilate, a été crucifié, est mort et a été enseveli, est descendu aux enfers, le troisième jour est ressuscité des morts, est monté aux cieux, est assis à la droite de Dieu le Père tout-puissant, d’où il viendra juger les vivants et les morts. Je crois en l’Esprit-Saint, à la sainte Eglise catholique, à la communion des saints, à la rémission des péchés, à la résurrection de la chair, à la vie éternelle. Amen.',
    en: 'I believe in God, the Father almighty, creator of heaven and earth. I believe in Jesus Christ, His only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; He descended to the dead. On the third day He rose again; he ascended into the heaven, He is seated at the right hand of the Father, and He will come to judge the living and the dead. I believe in the Holy Spirit, the Holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and the life everlasting. Amen'
  },

  /** Symbole de Nicée — livre p. 24 (EN) / p. 34 (FR). */
  niceneCreed: {
    source: SOURCE,
    reference: 'p. 24 (EN) / p. 34 (FR)',
    fr: 'Nous croyons en un seul Dieu, le Père tout-puissant, créateur du ciel et de la terre, de l’univers visible et invisible. Nous croyons en un seul Seigneur, Jésus Christ, le Fils unique de Dieu, né du Père avant tous les siècles. Il est Dieu, né de Dieu, lumière, née de la lumière, vrai Dieu, né du vrai Dieu. Engendré, non pas créé, de même nature que le Père ; et par lui tout a été fait. Pour nous les hommes, et pour notre salut, il descendit du ciel ; par l’Esprit Saint il a pris chair de la Vierge Marie, et s’est fait homme. Crucifié pour nous sous Ponce Pilate, il souffrit sa passion et fut mis au tombeau. Il ressuscita le troisième jour, conformément aux Ecritures, et il monta au ciel : il est assis à la droite du Père. Il reviendra dans la gloire pour juger les vivants et les morts, et son règne n’aura pas de fin. Nous croyons en l’Esprit Saint, qui est Seigneur et qui donne la vie, il procède du Père et du Fils. Avec le Père et le Fils, il reçoit même adoration et même gloire, il a parlé par les prophètes. Nous croyons en l’Eglise, une, sainte, catholique et apostolique. Nous reconnaissons un seul baptême pour le pardon des péchés. Nous attendons la résurrection des morts et la vie du monde à venir. Amen.',
    en: 'We believe in one God, the Father, the almighty, maker of heaven and earth, of all that is, seen and unseen. We believe in one Lord, Jesus Christ, the only son of God, eternally begotten of the Father, God from God, Light from Light, true God from true God, begotten, not made, of one being with the Father. Through Him all things were made. For us and for our salvation He came down from heaven; by the power of the Holy Spirit He became incarnate of the Virgin Mary, and was made man. For our sake He was crucified under Pontius Pilate; He suffered, died, and was buried. On the third day He rose again in accordance with the scriptures; He ascended in heaven and is seated at the right hand of the Father. He will come again in glory to judge the living and the dead, and His kingdom will have no end. We believe in the Holy Spirit, the Lord, the giver of life, who proceeds from the Father and the Son. With the Father and the Son He is worshipped and glorified. He has spoken through the prophets. We believe in one holy, catholic, and apostolic Church. We acknowledge one baptism for the forgiveness of sins. We look for the resurrection of the dead, and the life of the world to come. Amen'
  },

  /** Gloria — livre p. 15 (FR) / p. 5 (EN). */
  gloria: {
    source: SOURCE,
    reference: 'p. 5 (EN) / p. 15 (FR)',
    fr: 'Gloire à Dieu au plus haut des cieux et paix sur la terre aux hommes qu’il aime. Nous te louons, nous te bénissons, nous t’adorons, nous te glorifions, nous te rendons grâce pour ton immense gloire. Seigneur Dieu, roi du ciel, Dieu le Père tout-puissant. Seigneur, Fils unique, Jésus Christ. Seigneur Dieu, Agneau de Dieu, le Fils du Père. Toi qui enlèves le péché du monde, prends pitié de nous. Toi qui enlèves le péché du monde, reçois notre prière. Toi qui es assis à la droite du Père, prends pitié de nous. Car toi seul es saint, toi seul es Seigneur, toi seul es le Très Haut : Jésus Christ avec le Saint-Esprit, dans la gloire de Dieu le Père. Amen.',
    en: 'Glory to the Father in whom all things began / Glory to the Son who became the Son of Man, Glory to the Spirit who inspires and renews. The Lord our God forever. Alleluia.'
  },

  /** Prière du Seigneur — livre p. 4 (EN) / p. 17 (FR). */
  lordsPrayer: {
    source: SOURCE,
    reference: 'p. 4 (EN) / p. 17 (FR)',
    fr: 'Notre Père qui es aux cieux, que ton Nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel. Donne-nous aujourd’hui notre pain de ce jour. Pardonne-nous nos offenses, comme nous pardonnons aussi à ceux qui nous ont offensés. Et ne nous soumets pas à la tentation, mais délivre-nous du mal. Car c’est à toi qu’appartiennent le règne, la puissance et la gloire, dans les siècles des siècles. Amen.',
    en: 'Our father in heaven, Hallowed be your name, Your kingdom come, Your will be done, on earth as in heaven. Give us today our daily bread. Forgive us our sins, as we forgive those who sin against us. Lead us not into temptation but deliver us from evil. For the kingdom, the power and the glory are yours, now and forever. Amen'
  }
};
