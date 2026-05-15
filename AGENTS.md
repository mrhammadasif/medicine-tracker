# AGENTS.md — Project Architecture & Development Guide

> **Purpose**: This file provides all AI coding agents (Cursor, Claude Code, Antigravity, etc.) with the context needed to understand this project's architecture, conventions, and where to start implementing features.

---

## Project Overview

A **React Native mobile app** template built with Expo SDK 56, designed as a reusable starting point. The current use case is a **Medicine Reminder** app, but the architecture is generic and branch-able for other ideas.

| Layer              | Technology                                           | Version         |
|--------------------|------------------------------------------------------|-----------------|
| **Framework**      | Expo SDK 56 (beta) + React Native                    | 0.85.3          |
| **Language**       | TypeScript (strict mode)                             | 6.0.3           |
| **Styling**        | NativeWind v5 (Tailwind CSS v4 for React Native)     | 5.0.0-preview.3 |
| **UI Components**  | React Native Reusables (shadcn/ui port for RN)       | Not yet init'd  |
| **Navigation**     | Expo Router (file-based routing)                     | 56.2.0          |
| **State Mgmt**     | Zustand (hook-based, no providers)                   | 5.x             |
| **Backend / DB**   | Supabase (Auth + PostgreSQL + Storage)               | @supabase/supabase-js |
| **Camera**         | expo-camera (live capture only, no gallery)           | SDK 56          |
| **Location**       | expo-location (foreground, high accuracy)             | SDK 56          |
| **Notifications**  | expo-notifications (local scheduled notifications)   | SDK 56          |
| **Image Processing** | expo-image-manipulator (resize + compress)          | SDK 56          |
| **Icons**          | lucide-react-native                                  | latest          |
| **i18n**           | i18next + react-i18next + expo-localization           | latest          |

---

## Project Structure

```
med-reminder/
├── src/
│   ├── app/                         # Expo Router — file-based routes
│   │   ├── _layout.tsx              # Root layout: auth listener, notification handler,
│   │   │                            #   ThemeProvider, PortalHost, Stack navigator
│   │   ├── (auth)/                  # Auth route group (unauthenticated users)
│   │   │   ├── _layout.tsx          #   Auth guard: redirects to (tabs) if logged in
│   │   │   └── login.tsx            #   Login/signup form (phone + password)
│   │   ├── (tabs)/                  # Main app route group (authenticated users)
│   │   │   ├── _layout.tsx          #   Tab bar: redirects to (auth) if NOT logged in
│   │   │   ├── index.tsx            #   Home screen — today's medicines + missed summary
│   │   │   └── history.tsx          #   History screen — calendar view + day details
│   │   └── camera.tsx               # Full-screen modal: live photo capture
│   │
│   ├── components/                  # Reusable UI components
│   │   ├── index.ts                 #   Barrel exports for clean imports
│   │   ├── MedicineCard.tsx         #   Single dose card with status + "Take Now" action
│   │   ├── DoseTimeline.tsx         #   Vertical timeline of today's doses
│   │   ├── MissedDoseSummary.tsx    #   Horizontal scroll of missed doses
│   │   ├── HistoryCalendar.tsx      #   Month calendar with colored day dots
│   │   └── DoseDetailSheet.tsx      #   Day detail view with photo + location
│   │
│   ├── i18n/                         # Internationalization
│   │   ├── index.ts                 #   i18next init, language detection, exports
│   │   └── locales/                 #   Translation JSON files
│   │       ├── en.json              #     English (default/fallback)
│   │       └── ur.json              #     Urdu (RTL example)
│   │
│   ├── lib/                         # Utility modules (business-logic-free wrappers)
│   │   ├── supabase.ts              #   Supabase client init (AsyncStorage session)
│   │   ├── types.ts                 #   TypeScript interfaces: Medicine, DoseLog, etc.
│   │   ├── utils.ts                 #   cn(), formatDate(), formatTime(), getGreeting()
│   │   ├── location.ts             #   GPS: requestPermission(), getCurrentLocation()
│   │   ├── image.ts                 #   processPhoto(): resize 300px + JPEG 0.3 → base64
│   │   └── notifications.ts        #   setup handler, schedule/cancel notifications
│   │
│   ├── stores/                      # Zustand state stores
│   │   ├── auth-store.ts            #   user, session, isAuthenticated, signIn/Up/Out
│   │   └── medicine-store.ts        #   medicines[], todayDoses[], missedDoses[], CRUD
│   │
│   └── global.css                   # NativeWind v5 theme: Tailwind v4 imports +
│                                    #   CSS variables (light/dark) compatible with shadcn
│
├── assets/                          # Static assets (icons, splash, fonts)
├── metro.config.js                  # Metro bundler wrapped with withNativeWind
├── postcss.config.mjs               # PostCSS config for @tailwindcss/postcss
├── nativewind-env.d.ts              # TypeScript declarations for NativeWind + CSS modules
├── tsconfig.json                    # Strict TS, path aliases: @/* → ./src/*
├── app.json                         # Expo config: plugins, permissions, scheme
├── .env                             # EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_ANON_KEY
└── package.json
```

---

## Key Conventions

### Styling
- **All styling uses NativeWind v5** (Tailwind CSS classes on React Native components via `className` prop).
- CSS variables for theming are defined in `src/global.css` using the shadcn/ui convention (`--background`, `--foreground`, `--primary`, etc.).
- Use `cn()` from `@/lib/utils` to merge Tailwind classes: `cn("base-class", condition && "conditional-class")`.
- Dark mode is automatic via `useColorScheme()` + `.dark` CSS class.

### Path Aliases
- `@/*` maps to `./src/*` — use for all imports: `import { cn } from "@/lib/utils"`.
- `@/assets/*` maps to `./assets/*`.

### State Management (Zustand)
- Stores are in `src/stores/`. Each store is a single `create<T>()` call.
- **No providers needed** — just `import { useAuthStore } from "@/stores/auth-store"` and use directly.
- Pattern: state + setters + async action placeholders (actions contain `// TODO` comments).

### Navigation (Expo Router)
- **File-based routing** — creating a file in `src/app/` automatically creates a route.
- Route groups: `(auth)` for unauthenticated, `(tabs)` for authenticated.
- Auth guard is implemented in both group layouts via `<Redirect />`.
- Camera is a **fullScreenModal** presentation pushed from the stack.

### Supabase
- Client initialized in `src/lib/supabase.ts` using env vars.
- Auth uses **phone number + password** (`supabase.auth.signInWithPassword({ phone, password })`).
- Session is persisted in `AsyncStorage`.
- Auth state changes are listened to in `src/app/_layout.tsx` via `supabase.auth.onAuthStateChange`.
- **Row Level Security (RLS)** must be enabled on all tables — policies use `auth.uid()`.

### Components
- All custom components are in `src/components/` with a barrel export in `index.ts`.
- Components accept typed props (interfaces from `@/lib/types`).
- Components are **display-only shells** — no Supabase calls inside components. Data flows from stores.

### Internationalization (i18n)
- **Stack**: `i18next` + `react-i18next` + `expo-localization`.
- **Init**: `src/i18n/index.ts` is imported once in the root `_layout.tsx`.
- **Usage in components**: Use the `useTranslation` hook from `react-i18next`:
  ```tsx
  import { useTranslation } from "react-i18next";
  const { t } = useTranslation();
  // <Text>{t("home.todaysMedicines")}</Text>
  ```
- **Usage in non-component code**: Import `i18n` directly:
  ```ts
  import i18n from "i18next";
  i18n.t("notifications.reminderBody", { name: "Aspirin", dosage: "500mg" });
  ```
- **Translation files**: JSON files in `src/i18n/locales/`. Keys are organized by feature domain (`common`, `auth`, `home`, `history`, `camera`, `notifications`, `greeting`).
- **Adding a new language**:
  1. Create `src/i18n/locales/<code>.json` (copy `en.json` as template)
  2. Import it in `src/i18n/index.ts`
  3. Add it to the `resources` object and `supportedLanguages` array
- **Device language**: Auto-detected via `expo-localization` on first launch. Falls back to `en`.
- **Interpolation**: Use `{{variable}}` syntax in translation strings: `"Hello {{name}}"` → `t("key", { name: "World" })`.
- **All user-facing strings** must go through `t()` — never hardcode display text.

---

## Auth Architecture

```
App Launch
  │
  ├── _layout.tsx: listens to supabase.auth.onAuthStateChange
  │     └── Updates auth-store.setSession()
  │
  ├── If authenticated → (tabs)/_layout.tsx renders tab bar
  │     ├── index.tsx (Home)
  │     └── history.tsx (History)
  │
  └── If NOT authenticated → (auth)/_layout.tsx renders login
        └── login.tsx (Phone + Password form)
```

**Auth method**: Phone + Password via Supabase  
**Session persistence**: AsyncStorage (auto-refresh enabled)

---

## Database Schema (Supabase PostgreSQL)

```sql
-- Medicines (admin-assigned via Supabase Dashboard, not from the app)
CREATE TABLE medicines (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  dosage TEXT NOT NULL,
  instructions TEXT,
  schedule_times TIME[] NOT NULL,      -- e.g., ['08:00', '20:00']
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Dose logs (created when user takes or misses a dose)
CREATE TABLE dose_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  medicine_id UUID REFERENCES medicines(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  taken_at TIMESTAMPTZ,
  status TEXT CHECK (status IN ('taken', 'missed', 'pending')) DEFAULT 'pending',
  photo_base64 TEXT,                   -- 300px, JPEG 0.3 quality, ~10-30KB
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS Policies (users can only access their own data)
ALTER TABLE medicines ENABLE ROW LEVEL SECURITY;
ALTER TABLE dose_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own medicines" ON medicines FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users read own dose_logs" ON dose_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own dose_logs" ON dose_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own dose_logs" ON dose_logs FOR UPDATE USING (auth.uid() = user_id);
```

---

## Camera & Photo Flow

```
User taps "Take Now" on a pending dose
  → Navigate to /camera (fullScreenModal)
  → expo-camera: live capture only (NO gallery picker)
  → User takes photo → preview shown
  → On confirm:
      1. expo-image-manipulator: resize to 300px width, JPEG quality 0.3
      2. expo-location: get current GPS coordinates (parallel)
      3. Insert into dose_logs: { photo_base64, latitude, longitude, taken_at, status: 'taken' }
      4. Navigate back to Home
```

**Photos are stored as base64 strings directly in the database** (not in Supabase Storage).  
At 300px / 0.3 quality, each image is ~10-30KB.

---

## Notification Strategy

- **Trigger**: 5 minutes before each scheduled dose time.
- **Library**: expo-notifications (local, no push server needed).
- **Setup**: `setupNotificationHandler()` is called once at module level in `_layout.tsx`.
- **Scheduling**: On app launch + whenever medicines change, cancel all and reschedule.
- **Content**: `"💊 Time to take {name} ({dosage}) in 5 minutes!"`

---

## Current Template State

All files exist with proper TypeScript types and exports, but **business logic is not implemented**. Look for `// TODO` comments in:

| File | What to implement |
|------|-------------------|
| `stores/auth-store.ts` | `signInWithPhone()`, `signUp()`, `signOut()` — wire to `supabase.auth.*` |
| `stores/medicine-store.ts` | `fetchMedicines()`, `fetchTodayDoses()`, `fetchMissedDoses()`, `markDoseTaken()` |
| `app/camera.tsx` | `handleConfirm()` — call `processPhoto()`, `getCurrentLocation()`, save to Supabase |
| `app/(tabs)/index.tsx` | Wire to `useMedicineStore`, render `DoseTimeline` + `MissedDoseSummary` |
| `app/(tabs)/history.tsx` | Wire to store, render `HistoryCalendar` + `DoseDetailSheet` |
| `components/HistoryCalendar.tsx` | Build the actual calendar grid with date math |
| `lib/notifications.ts` | Add medicine-specific scheduling logic |

---

## Commands

```bash
# Start dev server
npx expo start --clear

# TypeScript check (should be 0 errors)
npx tsc --noEmit

# Add a React Native Reusables component (shadcn-style)
npx @react-native-reusables/cli@latest add <component-name>
# Available: button, card, badge, progress, separator, avatar, dialog, etc.

# Install new Expo module
npx expo install <package-name>

# Create development build (required for camera/location/notifications on device)
npx expo run:ios
npx expo run:android
```

---

## Environment Setup

1. Create a Supabase project at [database.new](https://database.new)
2. Enable **Phone Auth** in Dashboard → Authentication → Providers → Phone
3. Run the SQL schema above in Supabase SQL Editor
4. Copy `.env` and fill in your credentials:
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
5. Run `npx expo start --clear`

> **Note**: Camera, Location, and Notifications require a **development build** (`npx expo run:ios` / `npx expo run:android`). They do not work reliably in Expo Go or simulators.

---

## Design Direction (for UI implementation)

- **Dark mode first** with soft gradients (deep navy → dark purple)
- **Glassmorphism cards** with subtle blur and border
- **Color coding**: Green (#22c55e) = taken, Red (#ef4444) = missed, Amber (#f59e0b) = pending
- **Micro-animations**: Status transitions, button press feedback, timeline pulse
- **Typography**: System fonts (configured in global.css `--font-display`)
- **Icons**: Lucide React Native (`lucide-react-native`)
