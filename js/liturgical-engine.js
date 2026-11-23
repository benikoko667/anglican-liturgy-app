/**
 * Moteur Liturgique & Calculateur Canonique
 * Calcul des saisons, racines lunaires de Pâques, couleurs ecclésiastiques et cycles triennaux (A/B/C)
 * Conformité : Kitabu Cha Sala (p. 299, 743-744) & Cahier des Charges Diocèse de Goma
 */

import { LITURGICAL_COLORS, AFRICAN_COMMEMORATIONS, CANTICLES_ROTATION } from './data/calendar-data.js';

export class LiturgicalEngine {
  /**
   * Calcul de la date de Pâques grégorienne (Algorithme de Meeus/Jones/Butcher)
   */
  static getEasterDate(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31); // 3 = March, 4 = April
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
  }

  /**
   * Calcule le 1er Dimanche de l'Avent (4 dimanches avant Noël)
   */
  static getFirstSundayOfAdvent(year) {
    const christmas = new Date(year, 11, 25);
    const dayOfWeek = christmas.getDay(); // 0 is Sunday
    // Days back to the 4th Sunday before Christmas
    const offset = (dayOfWeek === 0 ? 7 : dayOfWeek) + 21;
    const advent = new Date(year, 11, 25 - offset);
    return advent;
  }

  /**
   * Calcule le cycle triennal du Lectionnaire (A, B, C)
   * L'année liturgique change le 1er Dimanche de l'Avent
   */
  static getYearCycle(date) {
    const year = date.getFullYear();
    const advent = this.getFirstSundayOfAdvent(year);
    // If date is on or after Advent Sunday, it belongs to next liturgical year
    const liturgicalYear = date >= advent ? year + 1 : year;
    const remainder = liturgicalYear % 3;
    if (remainder === 1) return 'A'; // e.g. 2026
    if (remainder === 2) return 'B'; // e.g. 2027
    return 'C'; // e.g. 2028
  }

  /**
   * Analyse liturgique complète pour une date donnée
   */
  static getLiturgicalDayInfo(date = new Date()) {
    const year = date.getFullYear();
    const easter = this.getEasterDate(year);

    // Repères mobiles
    const ashWednesday = new Date(easter);
    ashWednesday.setDate(easter.getDate() - 46);

    const palmSunday = new Date(easter);
    palmSunday.setDate(easter.getDate() - 7);

    const ascension = new Date(easter);
    ascension.setDate(easter.getDate() + 39);

    const pentecost = new Date(easter);
    pentecost.setDate(easter.getDate() + 49);

    const trinitySunday = new Date(easter);
    trinitySunday.setDate(easter.getDate() + 56);

    const advent = this.getFirstSundayOfAdvent(year);
    const christmas = new Date(year, 11, 25);
    const epiphany = new Date(year, 0, 6);

    // Baptême du Seigneur : premier dimanche APRÈS l'Épiphanie (6 janvier).
    // Il clôt le temps de Noël ; sans cette borne, l'Épiphanie durait jusqu'aux Cendres.
    const baptismOfLord = new Date(year, 0, 6);
    const daysUntilSunday = (7 - baptismOfLord.getDay()) % 7 || 7;
    baptismOfLord.setDate(baptismOfLord.getDate() + daysUntilSunday);
    // Borne exclusive : le Baptême fait encore partie du temps de Noël.
    const afterBaptism = new Date(baptismOfLord);
    afterBaptism.setDate(afterBaptism.getDate() + 1);

    const isSameDay = (a, b) =>
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate();

    // Vérifier les commémorations africaines propres
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const commemoration = AFRICAN_COMMEMORATIONS.find(c => c.month === month && c.day === day);

    let seasonCode = 'HATUA';
    let canonicalColor = LITURGICAL_COLORS.GREEN;
    let seasonName = { fr: 'Temps Ordinaire', en: 'Ordinary Time', sw: 'Wakati wa Kawaida (Hatua)' };
    let stepNumber = null;

    // Détermination de la saison — ordre chronologique du cycle liturgique.
    if (date >= advent && date < christmas) {
      seasonCode = 'KUJA';
      canonicalColor = LITURGICAL_COLORS.PURPLE;
      seasonName = { fr: 'Avent (Kuja)', en: 'Advent', sw: 'Majiilio (Kuja kwa Bwana)' };
    } else if (date >= christmas || date < afterBaptism) {
      // Noël court jusqu'au Baptême du Seigneur (dimanche suivant l'Épiphanie).
      seasonCode = isSameDay(date, epiphany) ? 'ONYESHO' : 'KUZALIWA';
      canonicalColor = LITURGICAL_COLORS.WHITE_GOLD;
      seasonName = isSameDay(date, epiphany)
        ? { fr: 'Épiphanie (Onyesho)', en: 'Epiphany', sw: 'Kudhihirishwa (Onyesho)' }
        : { fr: 'Temps de Noël (Kuzaliwa)', en: 'Christmas Season', sw: 'Sikukuu ya Kuzaliwa' };
    } else if (date < ashWednesday) {
      // Temps ordinaire « pré-carême » : l'Épiphanie ne s'étend plus jusqu'aux Cendres.
      seasonCode = 'HATUA';
      canonicalColor = LITURGICAL_COLORS.GREEN;
      seasonName = { fr: 'Temps Ordinaire', en: 'Ordinary Time', sw: 'Wakati wa Kawaida (Hatua)' };
    } else if (date < easter) {
      seasonCode = 'KUFUNGA';
      canonicalColor = LITURGICAL_COLORS.PURPLE;
      seasonName = { fr: 'Carême / Temps de Pénitence (Kufunga na Majivu)', en: 'Lent', sw: 'Kufunga / Majivu' };
    } else if (date < pentecost) {
      seasonCode = 'PASAKA';
      canonicalColor = LITURGICAL_COLORS.WHITE_GOLD;
      seasonName = { fr: 'Temps Pascal / Résurrection (Pasaka)', en: 'Eastertide', sw: 'Pasaka / Ufufuko' };
    } else if (date < trinitySunday) {
      // Pentecôte et sa semaine : rouge le dimanche, blanc/or durant la semaine.
      seasonCode = 'PENTEKOTE';
      canonicalColor = isSameDay(date, pentecost) ? LITURGICAL_COLORS.RED : LITURGICAL_COLORS.WHITE_GOLD;
      seasonName = isSameDay(date, pentecost)
        ? { fr: 'Dimanche de la Pentecôte', en: 'Pentecost Sunday', sw: 'Sikukuu ya Pentekote' }
        : { fr: 'Semaine de la Pentecôte', en: 'Week of Pentecost', sw: 'Wiki ya Pentekote' };
    } else if (isSameDay(date, trinitySunday)) {
      // Fête de la Sainte Trinité — previously swallowed by the Ordinary Time branch.
      seasonCode = 'TRINITE';
      canonicalColor = LITURGICAL_COLORS.WHITE_GOLD;
      seasonName = { fr: 'Sainte Trinité', en: 'Holy Trinity', sw: 'Utatu Mtakatifu' };
    } else if (date < advent) {
      seasonCode = 'HATUA';
      canonicalColor = LITURGICAL_COLORS.GREEN;
      // Dimanche après la Trinité : le dimanche suivant la Trinité est « Hatua 1 ».
      const diffDays = (date - trinitySunday) / (24 * 60 * 60 * 1000);
      stepNumber = Math.max(1, Math.round(diffDays / 7));
      seasonName = {
        fr: `Temps Ordinaire — Hatua ${stepNumber} (Dimanche après la Trinité)`,
        en: `Ordinary Time — Sunday ${stepNumber} after Trinity`,
        sw: `Majira ya Kawaida — Hatua ya ${stepNumber}`
      };
    }

    // Si une commémoration de martyrs africains a lieu aujourd'hui
    if (commemoration && date.getDay() !== 0) { // Ne supplante pas le dimanche sauf indication
      canonicalColor = LITURGICAL_COLORS[commemoration.color] || canonicalColor;
    }

    const yearCycle = this.getYearCycle(date);
    const dayOfWeek = date.getDay();
    const canticleOfTheDay = CANTICLES_ROTATION[dayOfWeek] || CANTICLES_ROTATION[1];

    return {
      date,
      // toISOString() décale d'un jour en UTC+2 (heure de Goma) : on formate la date locale.
      formattedDateStr: [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
      ].join('-'),
      dayOfWeek,
      seasonCode,
      seasonName,
      stepNumber,
      canonicalColor,
      yearCycle,
      commemoration,
      canticleOfTheDay,
      rules: canonicalColor.rules
    };
  }
}
