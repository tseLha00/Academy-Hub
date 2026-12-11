import type { Translation } from './de'

export const en: Translation = {
  language: {
    label: 'Language',
  },
  topbar: {
    logo: 'Accenture Logo',
    search: 'Search',
    searchPlaceholder: 'Search ...',
    notifications: 'Notifications',
    profileMenu: 'Profile menu',
  },
  sidebar: {
    navigation: 'Main navigation',
    dashboard: 'Dashboard',
    trainings: 'Training Tracker',
    vacationPlanner: 'Vacation Planner',
    learnerHub: 'Learner Hub',
    profile: 'Profile',
    logout: 'Logout',
  },
  placeholder: {
    notCreated: 'This page has not been created yet.',
  },
  trainingOverview: {
    title: 'Training Tracker',
    subtitle: 'Overview of your trainings and their status.',
    addTraining: 'Add training',
    tabsLabel: 'Training views',
    myTrainings: 'My trainings',
    myRequests: 'My requests',
    category: 'Category',
    allCategories: 'All categories',
    searchPlaceholder: 'Search trainings ...',
    columns: {
      planned: 'Planned',
      inProgress: 'In Progress',
      completed: 'Completed',
    },
    columnOptions: 'Options for',
    empty: 'No trainings yet.',
    loading: 'Loading trainings ...',
    startDate: 'Start: {{date}}',
    estimatedCompletionDate: 'Estimated end: {{date}}',
    dateNotSet: 'Not set',
    blocked: 'Blocked',
    errors: {
      unauthenticated: 'Sign in as a learner to view your trainings.',
      forbidden: 'Your account cannot access learner trainings.',
      requestFailed: 'Could not load trainings. Please try again.',
      invalidResponse: 'The training data returned by the server is invalid.',
    },
  },
}
