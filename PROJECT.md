# Project definition: courier app

A mobile-first app for delivery couriers: live demand map, earnings, and shift planning.

## Authentication (business rule)

- **Phone number is the only way to sign in.** There is no email, social, or guest login.
- **A phone number is mandatory for every user who enters the app.** No screen behind the login may be reachable without one.
- Why: operations and dispatch contact couriers by phone (shift changes, order issues, payouts). A user without a phone number cannot be contacted, so they must not get into the app.
- The phone number is stored with the session and is the user's identity across the app.

## Screens

- Login: phone number entry
- Map: demand heatmap and routes
- Earnings: earnings by day, week, month
- Planner: shift planning
