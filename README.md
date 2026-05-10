# MFF Dashboard Android App — Expo / React Native

A runnable Expo Android scaffold sharing the same rule engine as the React web app. It includes multi-account support, plan switching, journal entries, drawdown tracker, consistency calculator, eligibility checklist, contract limits, Builder daily loss monitor, Rapid intraday simulator placeholder, analytics, payout tracker, news warnings, opt-in leaderboard, and Expo notification hooks.

## Run on Android
```bash
npm install
npm run android
```

For the fastest test:
```bash
npm start
```
Then open with Expo Go on Android.

## Production integrations to add
- Firebase Auth: Google/Facebook/Discord OAuth.
- Firestore/Supabase sync for accounts, journal, settings, leaderboard opt-in.
- Expo/Firebase push notification backend.
- Broker websocket/API for real-time equity, balance, and unrealized P&L.
- Economic calendar and official MFF announcement API/RSS/admin feed.

## Important
The rules are encoded from the supplied feature spec and should be verified with official MyFundedFutures rules before live trading use.
