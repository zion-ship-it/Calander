# Calender Product Requirements Document

## 1. Product Summary

**Calender** is a mobile-optimized web calendar app that works like a familiar calendar, but every day includes fun, strange, real, discontinued, school-style, internet, regional, release-date, and invented holidays.

The app should feel useful first: users can open it, see a working calendar, browse days, search holidays alphabetically, and create their own holidays. The twist is that the calendar is playful, seasonal, and always a little different when reopened.

This is not a native iOS or Android app. Version 1 is a plain **HTML/CSS/JavaScript web app** designed for phones first, installable as a PWA, and usable without accounts.

## 2. Goals

- Build a mobile-first calendar that feels familiar, fast, and easy to use.
- Include at least one built-in holiday or notable date for every day of the year.
- Make invented holidays a core part of the app, not a small extra.
- Let the user create, edit, and save custom holidays locally in the browser.
- Provide an Admin area for changing holiday content and app configuration.
- Keep the app fun, lightweight, and quick to open.
- Support seasonal animated backgrounds that change the app's atmosphere throughout the year.
- Avoid notifications, social sharing, native app complexity, and account systems in v1.

## 3. Non-Goals

- No native iOS app in v1.
- No native Android app in v1.
- No user accounts or cloud sync in v1.
- No push notifications in v1.
- No social sharing in v1.
- No backend API required for v1.
- No complex productivity calendar features like meeting invites, shared calendars, attendee lists, or enterprise scheduling.

## 4. Target User

The first target user is the creator of the app.

This means the product should optimize for personal delight and repeated casual use instead of trying to satisfy a broad corporate audience. The app succeeds if it becomes something the creator actually wants to open regularly for fun.

Secondary future users may include people who enjoy weird holidays, fake holidays, internet culture, calendar browsing, and lightweight customization.

## 5. Core Use Case

The main use case is simple:

1. Open the app.
2. See a real working calendar.
3. Tap a date.
4. Discover real, weird, discontinued, upcoming, or invented holidays.
5. Optionally create a personal holiday.
6. Come back later and see the app feel fresh again.

The app is not primarily for productivity, planning, marketing, reminders, or social posting. It is a quick fun calendar experience.

## 6. Product Principles

- **Calendar first:** The app must behave like a real calendar before the fun layer matters.
- **Fun without friction:** No login walls, notifications, or heavy setup.
- **Invented holidays matter:** Fake holidays are a main reason the app exists.
- **Fresh on reload:** Built-in featured content can rotate or shuffle so the app does not feel static.
- **User data stays stable:** Custom holidays created by the user must remain saved in the browser.
- **Mobile-first:** Every primary action must work comfortably on a phone screen.
- **Admin-editable:** The creator should be able to adjust holiday content without editing source code.

## 7. MVP Feature Requirements

### 7.1 Calendar View

The app must include a full calendar interface similar in behavior to Google Calendar.

Required:

- Month grid view.
- Current day highlighting.
- Ability to move between months.
- Tap a day to open its details.
- Show holiday indicators inside each day cell.
- Mobile-friendly layout with large enough tap targets.
- Clear handling for days outside the current month.

Nice to have:

- Swipe left/right to change months.
- Small visual markers showing how many holidays exist on a day.
- Jump back to today button.

### 7.2 Day Detail View

When a user taps a date, the app should show all holidays and notable items for that day.

Each holiday item should display:

- Holiday name.
- Date.
- Category.
- Region.
- Real, discontinued, release, school-style, internet, or invented label.
- Short description.
- Emoji or visual marker.
- Color/category styling.
- Notes when available.

The day detail should support multiple holidays per day, including both built-in and custom holidays.

### 7.3 Built-In Holiday Database

Version 1 must launch with at least one built-in holiday or notable date for every day of the year.

Supported content types:

- Real holidays.
- International observances.
- USA holidays and observances.
- Europe-focused holidays and observances.
- Asia-focused holidays and observances.
- Global observances.
- Internet holidays.
- Food days.
- Elementary-school-style holidays.
- Opposite Day-style silly holidays.
- Discontinued holidays.
- Historical observances.
- Pop culture dates.
- Upcoming and current release dates.
- Invented holidays.

Required regions:

- USA.
- Europe.
- Asia.
- Global.
- Internet.
- Local/Custom.

Release-date categories may include:

- Movies.
- TV.
- Video games.
- Music.
- Tech products.
- Books.
- Events.

Because release dates change often, the app should mark them clearly and make them editable in Admin.

### 7.4 Invented Holidays

Invented holidays are a core differentiator.

Requirements:

- Invented holidays must be clearly labeled as invented.
- Invented holidays should appear frequently.
- Invented holidays can be used to make weak calendar days more fun.
- Invented holidays should feel playful, odd, and memorable.
- Invented holiday descriptions should not pretend to be historical fact.

Example labels:

- Invented.
- Made Up.
- Calender Original.

### 7.5 Custom Holiday Creation

Users must be able to create their own holidays without an account.

Custom holiday fields:

- Name.
- Date.
- Category.
- Description.
- Real or invented label.
- Emoji.
- Color.
- Repeats yearly toggle.
- Notes.

Requirements:

- Custom holidays save locally in the browser.
- Custom holidays survive page reloads.
- Custom holidays appear on the month grid and day detail view.
- Users can edit and delete custom holidays.
- Custom holidays should use the Local/Custom region by default.

### 7.6 Fresh Reload Behavior

When the app reloads, it should feel slightly different while preserving user-created data.

Required:

- User-created holidays remain unchanged.
- Featured built-in holidays may rotate.
- Invented holidays may shuffle priority or presentation.
- Day cells may show different featured labels when multiple built-in holidays exist.

The app should not randomly delete, corrupt, or permanently rewrite user-created holidays.

### 7.7 Search And A-Z Browsing

The app must support alphabetical discovery.

Required:

- A-Z holiday browsing.
- Search by holiday name.
- Search results should include built-in and custom holidays.
- Results should show date, category, region, and label.
- Tapping a result opens the related day detail.

Nice to have:

- Filter by category.
- Filter by region.
- Filter by real vs invented.
- Filter by release dates.

### 7.8 Admin Area

The app must include an Admin area for changing built-in holidays and app configuration.

Access:

- Admin is protected by a password.
- The password is the fixed answer to a well-known riddle.
- The riddle prompt should be shown on the Admin login screen.
- The answer should not be visually exposed in the UI.

Admin capabilities:

- Add built-in holidays.
- Edit built-in holidays.
- Delete built-in holidays.
- Configure categories.
- Configure colors.
- Configure seasonal background behavior.
- Manage featured holiday rotation rules if practical.

Important v1 implementation note:

Because this is a plain HTML/CSS/JS app with no backend, Admin security is lightweight and local-only. It is meant to prevent casual access, not provide strong production-grade security.

### 7.9 PWA And Offline Support

The app should be installable to a phone home screen and work offline.

Required:

- Web app manifest.
- Mobile app icons.
- Service worker for offline caching.
- Local storage or IndexedDB for custom holidays and Admin-edited content.
- Basic offline fallback behavior.

The PWA should still feel like a web app, not require app store distribution.

## 8. Design Requirements

### 8.1 Overall Design Direction

Calender should look and behave like a clean modern calendar, with fun visual twists.

The layout should borrow the clarity of Google Calendar:

- Clear month grid.
- Readable dates.
- Obvious current day.
- Simple navigation.
- Practical day detail panel.

The fun should come from:

- Seasonal animated backgrounds.
- Color-coded holiday categories.
- Emoji markers.
- Playful holiday labels.
- Light surprise and rotation.

### 8.2 Seasonal Animated Backgrounds

The app should visually change with the season.

Examples:

- Summer: warm background, melting effect, sunshine movement.
- Winter: icy background, icicles, frost effects.
- Spring: fresh color movement, light bloom or rain-like motion.
- Fall: warm leaves or subtle falling motion.

Requirements:

- Animations must be subtle enough that the calendar remains readable.
- Animations must not block taps or scrolling.
- Animations must be performant on mobile.
- Users should still be able to use the app when reduced motion is enabled.

### 8.3 Category Styling

Holiday categories should have color and emoji support.

Example categories:

- Food.
- Internet.
- Invented.
- Real Holiday.
- Discontinued.
- School.
- Release Date.
- Pop Culture.
- Regional.
- Global.
- Custom.

Each category should support:

- Color.
- Emoji.
- Label.

### 8.4 Mobile Layout

The first viewport should show the calendar immediately.

Required:

- No marketing landing page.
- No oversized hero section.
- Bottom or top navigation optimized for mobile.
- Month navigation easy to reach.
- Day detail view readable on small screens.
- Admin access available but not visually dominant.

## 9. Data Model

Each holiday should use a consistent structure.

Suggested fields:

```json
{
  "id": "opposite-day",
  "name": "Opposite Day",
  "month": 1,
  "day": 25,
  "category": "Internet",
  "region": "Internet",
  "type": "real",
  "description": "A silly observance where people say or do the opposite of what they mean.",
  "emoji": "↔️",
  "color": "#4f46e5",
  "repeatsYearly": true,
  "notes": "",
  "source": "curated",
  "lastUpdated": "2026-05-11"
}
```

Suggested type values:

- `real`
- `invented`
- `discontinued`
- `release`
- `school`
- `internet`
- `custom`

## 10. Technical Requirements

### 10.1 Stack

Version 1 should use:

- HTML.
- CSS.
- JavaScript.
- LocalStorage or IndexedDB.
- Service worker.
- Web app manifest.

No required framework for v1.

### 10.2 Storage

The app should store user-created holidays and Admin changes in the browser.

Recommended:

- Use IndexedDB if content editing becomes large or structured.
- Use LocalStorage only if data remains small and simple.

Storage should include:

- Custom holidays.
- Admin-edited holidays.
- Category configuration.
- Seasonal settings.
- App preferences if added later.

### 10.3 Content Loading

Built-in holiday content can begin as a JavaScript or JSON data file.

The app should merge data in this order:

1. Default built-in holidays.
2. Admin-edited overrides.
3. User-created custom holidays.

This allows the original content to exist while local edits customize the experience.

### 10.4 Performance

The app should:

- Load quickly on mobile.
- Avoid heavy animation libraries.
- Keep calendar rendering fast.
- Avoid re-rendering the entire app unnecessarily.
- Work smoothly with at least 365 built-in holidays.

## 11. Content Guidelines

### 11.1 Quality Bar

Holiday content should be:

- Fun.
- Short.
- Easy to understand.
- Clearly labeled.
- Not overly corporate.
- Not pretending invented items are real.

### 11.2 Invented Holiday Guidelines

Invented holidays should:

- Be obviously fake or clearly labeled.
- Have a specific comedic idea.
- Avoid mean-spirited jokes.
- Avoid impersonating real cultural or religious observances.
- Avoid misinformation around current events or releases.

### 11.3 Real Holiday Guidelines

Real holidays should:

- Be labeled accurately.
- Include region when known.
- Avoid overclaiming global relevance.
- Be editable when information changes.

### 11.4 Release Date Guidelines

Release dates should:

- Include category and region when possible.
- Be easy to update in Admin.
- Be marked as release/event content, not a holiday.
- Avoid pretending unconfirmed release dates are confirmed.

## 12. Success Metrics

Because v1 is personal-first, success should be measured by actual usage and enjoyment rather than large audience metrics.

Primary success metric:

- The creator wants to use the app regularly.

Supporting signals:

- The app opens quickly on mobile.
- The calendar feels clear and functional.
- Every day has at least one item.
- Custom holiday creation is easy.
- Admin editing is understandable.
- The seasonal backgrounds make the app feel more alive.
- Reloading the app gives a small sense of freshness.

## 13. MVP Acceptance Criteria

The MVP is complete when:

- A user can open Calender on a phone-sized screen.
- The current month calendar appears immediately.
- Every day has at least one built-in holiday or notable date.
- A user can tap a day and see holiday details.
- A user can create a custom holiday.
- Custom holidays save in the browser.
- A user can browse holidays A-Z.
- A user can search holidays by name.
- The app has an Admin area.
- The Admin area is protected by a fixed riddle-answer password.
- Admin can add, edit, and delete holiday content.
- The app has seasonal animated backgrounds.
- The app has a manifest and basic offline PWA support.
- There are no accounts, notifications, or social sharing features in v1.

## 14. Future Ideas

Possible future features:

- Optional cloud sync.
- Shareable holiday cards.
- Import/export custom holidays.
- Public user-submitted holiday packs.
- More advanced filters.
- Region-specific calendar packs.
- Desktop layout improvements.
- Optional reminders.
- Better moderation tools if public submissions are added.
- API-backed content updates.

## 15. Open Questions

- What exact fixed riddle and answer should protect Admin?
- Should Admin edits be exportable so content can move between browsers?
- Should release dates be manually curated only, or imported from a source later?
- How many invented holidays should appear per day when multiple items exist?
- Should seasonal backgrounds be automatic by date, manually configurable, or both?
- Should the app support leap day content for February 29?

