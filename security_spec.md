# Security Specification — Millennials Firestore Rules

## 1. Data Invariants
1. **Strict Ownership Isolation**: Every document under `/users/{userId}/...` belongs solely to `request.auth.uid == userId`. Cross-user reads, lists, creates, updates, or deletes are denied.
2. **Email Verification Gate**: All mutating operations (`create`, `update`, `delete`) require `request.auth.token.email_verified == true`.
3. **Immutable Identity & Creation Timestamps**: `ownerId`, `id`/`planId`/`recipeId`, and `createdAt` can never be mutated after creation.
4. **Master Gate for Grocery State**: A `groceryStates/{planId}` document can only be created or updated if the parent `/users/{userId}/mealPlans/{planId}` document exists and is owned by `request.auth.uid`.
5. **Bounded Collections & Arrays**: `slots` map max 21 keys, `checkedItems` max 150 string entries, `customItems` max 30 string entries, all string fields enforce explicit `.size()` bounds.
6. **Temporal Integrity**: `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
7. **Zero Shadow Fields**: `create` enforces both `hasAll` and `hasOnly`; every `update` action branch enforces `affectedKeys().hasOnly(...)` inside a rule wrapped by `isValid[Entity]()`.
8. **No PII Stored in Firestore**: Email, phone, and home addresses are never persisted to Firestore documents.

## 2. The "Dirty Dozen" Attack Payloads
1. **Cross-user Meal Plan Read**: Authenticated user `bob` requests `GET /users/alice/mealPlans/plan_1` -> `PERMISSION_DENIED`.
2. **Owner ID Spoofing on Create**: User `alice` creates `/users/alice/mealPlans/plan_1` with `{ ownerId: "bob" }` -> `PERMISSION_DENIED`.
3. **Unverified Email Write**: User `alice` with `email_verified: false` attempts to create a meal plan -> `PERMISSION_DENIED`.
4. **Shadow Field Injection**: User `alice` creates a meal plan including `isAdmin: true` -> `PERMISSION_DENIED`.
5. **ID Poisoning**: User `alice` creates `/users/alice/mealPlans/bad$id..with spaces` -> `PERMISSION_DENIED`.
6. **Oversized Plan Name**: User `alice` sets `name` to a 500-character string -> `PERMISSION_DENIED`.
7. **Invalid Region Enum**: User `alice` sets `regionFocus: "North India"` -> `PERMISSION_DENIED`.
8. **Client-Forged Timestamp**: User `alice` sets `createdAt` to a past timestamp instead of `request.time` -> `PERMISSION_DENIED`.
9. **Immutable Field Mutation**: User `alice` updates `ownerId` or `createdAt` on an existing meal plan -> `PERMISSION_DENIED`.
10. **Orphaned Grocery State**: User `alice` creates `/users/alice/groceryStates/nonexistent_plan` -> `PERMISSION_DENIED`.
11. **Oversized Checked Items Array**: User `alice` writes 200 items into `checkedItems` -> `PERMISSION_DENIED`.
12. **Blanket List Query Bypass**: Unauthenticated or wrong-owner `LIST /users/alice/mealPlans` -> `PERMISSION_DENIED`.
