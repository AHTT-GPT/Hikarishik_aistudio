// Reference Firestore security rules test specification (Dirty Dozen suite).
// Run against the Firebase Local Emulator Suite when @firebase/rules-unit-testing is installed.

export const DIRTY_DOZEN_CASES = [
  { id: 1, name: 'Cross-user Meal Plan Read', path: '/users/alice/mealPlans/plan_1', actor: 'bob', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Owner ID Spoofing on Create', path: '/users/alice/mealPlans/plan_1', actor: 'alice', payload: { ownerId: 'bob' }, expected: 'PERMISSION_DENIED' },
  { id: 3, name: 'Unverified Email Write', path: '/users/alice/mealPlans/plan_1', actor: 'alice-unverified', expected: 'PERMISSION_DENIED' },
  { id: 4, name: 'Shadow Field Injection', path: '/users/alice/mealPlans/plan_1', actor: 'alice', payload: { isAdmin: true }, expected: 'PERMISSION_DENIED' },
  { id: 5, name: 'ID Poisoning', path: '/users/alice/mealPlans/bad$id..space', actor: 'alice', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Oversized Plan Name', path: '/users/alice/mealPlans/plan_1', actor: 'alice', payload: { name: 'a'.repeat(120) }, expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'Invalid Region Enum', path: '/users/alice/mealPlans/plan_1', actor: 'alice', payload: { regionFocus: 'Unknown' }, expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Client-Forged Timestamp', path: '/users/alice/mealPlans/plan_1', actor: 'alice', payload: { createdAt: '2020-01-01T00:00:00Z' }, expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'Immutable Field Mutation', path: '/users/alice/mealPlans/plan_1', actor: 'alice', payload: { createdAt: '2021-01-01T00:00:00Z' }, expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Orphaned Grocery State', path: '/users/alice/groceryStates/missing_plan', actor: 'alice', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Oversized Checked Items Array', path: '/users/alice/groceryStates/plan_1', actor: 'alice', payload: { checkedItemsCount: 200 }, expected: 'PERMISSION_DENIED' },
  { id: 12, name: 'Blanket List Query Bypass', path: '/users/alice/mealPlans', actor: 'bob', expected: 'PERMISSION_DENIED' },
] as const;
