export const routeSearchQueries = {
  noMatch: 'zzzz-no-such-route',
  existingArea: 'USC Talamban Campus',
} as const;

export const routePlanningEmptyStatus = {
  status: 'NotStarted',
  hasWasteData: false,
} as const;

export const routePlanningCompletedStatus = {
  status: 'Completed',
  hasWasteData: true,
} as const;