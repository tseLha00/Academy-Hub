// German texts. This file defines the structure; en.ts must provide the same keys.
export const de = {
  language: {
    label: 'Sprache',
  },
  topbar: {
    logo: 'Accenture Logo',
    search: 'Suche',
    searchPlaceholder: 'Suche ...',
    notifications: 'Benachrichtigungen',
    profileMenu: 'Profilmenü',
  },
  sidebar: {
    navigation: 'Hauptnavigation',
    dashboard: 'Dashboard',
    trainings: 'Training Tracker',
    vacationPlanner: 'Ferienplaner',
    learnerHub: 'Learner Hub',
    profile: 'Profil',
    logout: 'Logout',
  },
  placeholder: {
    notCreated: 'Diese Seite wurde noch nicht erstellt.',
  },
  trainingOverview: {
    title: 'Training Tracker',
    subtitle: 'Übersicht über deine Trainings und deren Status.',
    addTraining: 'Training hinzufügen',
    tabsLabel: 'Trainingsansichten',
    myTrainings: 'Meine Trainings',
    myRequests: 'Meine Anfragen',
    category: 'Kategorie',
    allCategories: 'Alle Kategorien',
    searchPlaceholder: 'Training suchen ...',
    columns: {
      planned: 'Geplant',
      inProgress: 'In Bearbeitung',
      completed: 'Abgeschlossen',
    },
    columnOptions: 'Optionen für',
    empty: 'Noch keine Trainings.',
    loading: 'Trainings werden geladen ...',
    startDate: 'Start: {{date}}',
    estimatedCompletionDate: 'Geschätztes Ende: {{date}}',
    dateNotSet: 'Nicht festgelegt',
    blocked: 'Blockiert',
    errors: {
      unauthenticated: 'Bitte melde dich als Lernende:r an, um deine Trainings zu sehen.',
      forbidden: 'Dein Konto hat keinen Zugriff auf die Lernenden-Trainings.',
      requestFailed: 'Trainings konnten nicht geladen werden. Bitte versuche es erneut.',
      invalidResponse: 'Die Trainingsdaten vom Server haben ein ungültiges Format.',
    },
  },
}

export type Translation = typeof de
