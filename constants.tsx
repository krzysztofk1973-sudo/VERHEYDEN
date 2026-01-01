
import { DayType, Language } from './types';

export const TRANSLATIONS: Record<Language, any> = {
  [Language.PL]: {
    months: ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'],
    daysShort: ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'],
    headerTitle: 'Kalendarz',
    headerSub: 'Harmonogram Operacyjny 2026',
    filters: {
      holidays: 'Święta',
      rest: 'Odpoczynek',
      const: 'Budowa',
      notes: 'Notatki'
    },
    actions: {
      reset: 'Resetuj',
      print: 'Drukuj',
      menu: 'Opcje',
      lang: 'Język'
    },
    legend: {
      title: 'Legenda',
      subtitle: 'Statusy Dni',
      types: {
        holiday: { 
          title: 'Święta', 
          desc: 'Dni ustawowo wolne od pracy, w których większość firm i instytucji jest zamknięta, a pracownicy mają zagwarantowany odpoczynek.' 
        },
        rest: { 
          title: 'Odpoczynek (recup)', 
          desc: 'Dni wolne przyznawane w zamian za wcześniej przepracowane nadgodziny lub pracę w dniu wolnym — służą wyrównaniu czasu pracy i regeneracji.' 
        },
        construction: { 
          title: 'Bouwverlof', 
          desc: 'Z góry ustalony, wspólny okres przerwy wakacyjnej w sektorze budowlanym, podczas którego większość firm wstrzymuje prace i pracownicy korzystają z urlopu.' 
        },
        standard: { 
          title: 'Roboczy', 
          desc: 'Standardowy dzień pracy, w którym firmy działają normalnie, a obowiązuje regularny harmonogram i typowe godziny operacyjne.' 
        }
      }
    },
    modal: {
      config: 'Edycja Dnia',
      status: 'Wybierz status',
      desc: 'Notatka',
      placeholder: 'Wpisz szczegóły...',
      cancel: 'Anuluj',
      update: 'Zapisz',
      ready: 'Gotowe',
      dayTypes: {
        work: 'Roboczy',
        holiday: 'Święto',
        rest: 'Odpoczynek',
        const: 'Budowlany',
        replace: 'Zamienny'
      }
    }
  },
  [Language.EN]: {
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    daysShort: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    headerTitle: 'Calendar',
    headerSub: 'Operational Schedule 2026',
    filters: {
      holidays: 'Holidays',
      rest: 'Rest',
      const: 'Const',
      notes: 'Notes'
    },
    actions: {
      reset: 'Reset',
      print: 'Print',
      menu: 'Options',
      lang: 'Language'
    },
    legend: {
      title: 'Legend',
      subtitle: 'Day Statuses',
      types: {
        holiday: { 
          title: 'Holidays', 
          desc: 'Statutory days off from work when most companies and institutions are closed, and employees are guaranteed rest.' 
        },
        rest: { 
          title: 'Rest (recup)', 
          desc: 'Days off granted in exchange for previously worked overtime or work on a day off — used to equalize working time and for regeneration.' 
        },
        construction: { 
          title: 'Bouwverlof', 
          desc: 'A pre-determined, common holiday period in the construction sector during which most companies suspend work and employees take leave.' 
        },
        standard: { 
          title: 'Working day', 
          desc: 'A standard working day where companies operate normally, with a regular schedule and typical operating hours.' 
        }
      }
    },
    modal: {
      config: 'Edit Day',
      status: 'Select status',
      desc: 'Note',
      placeholder: 'Details...',
      cancel: 'Cancel',
      update: 'Save',
      ready: 'Ready',
      dayTypes: {
        work: 'Work day',
        holiday: 'Holiday',
        rest: 'Rest day',
        const: 'Construction',
        replace: 'Replacement'
      }
    }
  },
  [Language.NL]: {
    months: ['Januari', 'Februari', 'Maart', 'April', 'Mei', 'Juni', 'Juli', 'Augustus', 'September', 'Oktober', 'November', 'December'],
    daysShort: ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo'],
    headerTitle: 'Kalender',
    headerSub: 'Operationeel Schema 2026',
    filters: {
      holidays: 'Feestdagen',
      rest: 'Rustdagen',
      const: 'Bouw',
      notes: 'Notities'
    },
    actions: {
      reset: 'Resetten',
      print: 'Printen',
      menu: 'Opties',
      lang: 'Taal'
    },
    legend: {
      title: 'Legende',
      subtitle: 'Dagstatussen',
      types: {
        holiday: { 
          title: 'Feestdagen', 
          desc: 'Wettelijke feestdagen waarop de meeste bedrijven en instellingen gesloten zijn en werknemers gegarandeerde rust hebben.' 
        },
        rest: { 
          title: 'Rust (recup)', 
          desc: 'Vrije dagen toegekend in ruil for eerder gewerkte overuren of werk op een vrije dag — dienen voor de inhaalslag van werktijd en herstel.' 
        },
        construction: { 
          title: 'Bouwverlof', 
          desc: 'Een vooraf vastgestelde, gezamenlijke vakantieperiode in de bouwsector waarin de meeste bedrijven de werkzaamheden staken en werknemers vakantie opnemen.' 
        },
        standard: { 
          title: 'Werkdag', 
          desc: 'Een standaard werkdag waarop bedrijven normaal functioneren, met een regulier rooster en typische openingstijden.' 
        }
      }
    },
    modal: {
      config: 'Dag Bewerken',
      status: 'Selecteer status',
      desc: 'Notitie',
      placeholder: 'Details...',
      cancel: 'Annuleren',
      update: 'Opslaan',
      ready: 'Klaar',
      dayTypes: {
        work: 'Werkdag',
        holiday: 'Feestdag',
        rest: 'Rustdag',
        const: 'Bouwverlof',
        replace: 'Vervanging'
      }
    }
  },
  [Language.FR]: {
    months: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
    daysShort: ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'],
    headerTitle: 'Calendrier',
    headerSub: 'Horaire Opérationnel 2026',
    filters: {
      holidays: 'Fériés',
      rest: 'Repos',
      const: 'Bâtiment',
      notes: 'Notes'
    },
    actions: {
      reset: 'Réinitialiser',
      print: 'Imprimer',
      menu: 'Options',
      lang: 'Langue'
    },
    legend: {
      title: 'Légende',
      subtitle: 'Statut des jours',
      types: {
        holiday: { 
          title: 'Jours fériés', 
          desc: 'Jours de congé légaux pendant lesquels la plupart des entreprises et institutions sont fermées et les employés ont un repos garanti.' 
        },
        rest: { 
          title: 'Repos (recup)', 
          desc: 'Jours de congé accordés en échange d\'heures supplémentaires effectuées précédemment ou de travail un jour de congé — servent à compenser le temps de travail et à la récupération.' 
        },
        construction: { 
          title: 'Congés bâtiment', 
          desc: 'Période de vacances commune et prédéterminée dans le secteur de la construction, pendant laquelle la plupart des entreprises suspendent leurs activités et les employés prennent congé.' 
        },
        standard: { 
          title: 'Jour ouvrable', 
          desc: 'Journée de travail standard où les entreprises fonctionnent normalement, with a regular schedule and typical operating hours.' 
        }
      }
    },
    modal: {
      config: 'Modifier le jour',
      status: 'Choisir le statut',
      desc: 'Note',
      placeholder: 'Détails...',
      cancel: 'Annuler',
      update: 'Enregistrer',
      ready: 'Terminé',
      dayTypes: {
        work: 'Jour ouvrable',
        holiday: 'Jour férié',
        rest: 'Jour de