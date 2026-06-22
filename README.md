# Animated Login Form

A modern, professional, fully responsive **animated login page** built with vanilla **HTML, CSS, and JavaScript** — no frameworks, no build step.

It features a glassmorphism card on an animated gradient background, floating labels, real-time validation, a show/hide password toggle, ripple click effects, a loading state on submit, and toast notifications. Designed to feel like a real product login (think Linear / Vercel / Notion), not a generic template.

---

## ✨ Preview

> Add a screenshot here named `preview.png` (or `.jpg`) in the project root:
>
> ```md
> ![Login preview](preview.png)
> ```
>
> Suggested screenshots:
> - `preview.png` — default state
> - `preview-error.png` — validation error state
> - `preview-mobile.png` — mobile/responsive view

---

## 📁 Folder Structure

```
animated-login/
├── index.html        # Markup & semantic structure
├── style.css         # All styling (design tokens, animations, responsive)
├── script.js         # Interactivity (validation, toggle, ripple, toast)
└── README.md         # You are here
```

> No build tools, bundlers, package managers, or dependencies. Just three files.

---

## 🚀 Features

### UI / UX
- 🎨 **Glassmorphism card** centered on an animated gradient background
- 🌫️ Two slow-floating **gradient blobs** + subtle grid overlay for depth
- ⬆️ **Floating labels** that lift and color-shift on focus / when filled
- 👁️ **Show/hide password** toggle with animated eye / eye-off icons
- ✅ **Custom checkbox** with smooth checked transition
- 🔗 "Remember me" + "Forgot password" row
- 🌈 **Gradient primary button** with hover gradient shift and click **ripple** effect
- ⏳ Loading **spinner state** on submit (simulated request)
- 🔘 Social sign-in buttons (Google, GitHub, Apple) with real brand-colored Google icon
- 🍞 Animated **toast notifications** for success and error feedback

### Validation
- ✉️ Email format validation (regex)
- 🔒 Password minimum length validation
- ❌ Animated shake + red border on invalid fields
- ✅ Green border + check state on valid fields
- 📢 Inline `aria-live` error messages for screen readers
- 🕵️ Live `blur` validation in addition to submit validation

### Responsive & Accessible
- 📱 Fully responsive (desktop, tablet, mobile breakpoints)
- ♿ Semantic HTML5, proper `<label>` associations, `aria-label` on icon buttons
- ⌨️ Full keyboard navigation with visible focus states
- 🌗 Respects `prefers-reduced-motion` — disables animations for users who request it

### Code Quality
- 🧱 BEM-style class naming (`.field`, `.field__input`, `.field--with-icon`, `.field.is-invalid`)
- 🎛️ **CSS Custom Properties** (design tokens) for colors, radii, transitions, fonts
- 💬 Meaningful comments grouped by section
- 🧩 Cleanly separated files: structure / style / behavior

---

## 🛠️ Technologies Used

| Layer        | Tech                                                                 |
|--------------|----------------------------------------------------------------------|
| Markup       | HTML5 (semantic)                                                     |
| Styling      | CSS3 — custom properties, grid, flexbox, transitions, keyframes      |
| Behavior     | Vanilla JavaScript (ES6+) — no dependencies                          |
| Fonts        | [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts    |
| Icons        | Inline SVG (no icon library)                                         |

---

## 💻 Setup & Installation

There is **no build step**. You only need a browser.

### Option 1 — Just open the file
1. Download or clone the repository.
2. Double-click `index.html`. It will open in your default browser.

### Option 2 — Run with a local server (recommended)
A local server avoids any browser quirks with file:// URLs.

**Using VS Code:**
- Install the **Live Server** extension → right-click `index.html` → *Open with Live Server*.

**Using Python 3:**
```bash
python -m http.server 5500
```
Then open <http://localhost:5500> in your browser.

**Using Node.js (with npx):**
```bash
npx serve .
```

### Option 3 — Clone via Git
```bash
git clone https://github.com/your-username/animated-login.git
cd animated-login
# then open index.html or use a local server as above
```

---

## 🧪 How to Use / Test

1. Try submitting the form **empty** → see red shake + inline error.
2. Type an **invalid email** (e.g. `hello@x`) → see live error on blur.
3. Type a **password shorter than 6 characters** → see the length error.
4. Click the **eye icon** to show/hide your password.
5. Fill both fields with valid input and submit → see the spinner, then the success toast.
6. Resize the window or open DevTools' mobile preview to check responsive behavior.

---

## 🌐 Browser Compatibility

Tested and working on the latest versions of:

| Browser     | Supported |
|-------------|-----------|
| Chrome      | ✅        |
| Firefox     | ✅        |
| Safari      | ✅        |
| Edge        | ✅        |
| Opera       | ✅        |

> Uses modern CSS such as `backdrop-filter`, custom properties, and `:focus-visible`. Should degrade gracefully on older browsers — the form will remain fully usable, just with reduced blur/glass effects.

---

## ⚠️ Known Limitations

- 🔌 **No backend.** Submission is simulated with `setTimeout`. There is no real authentication, session, or API call.
- 🍪 **No persistence.** "Remember me" is decorative; no cookies or `localStorage` are used.
- 🔐 **Social buttons** are decorative — they do not initiate real OAuth flows.
- 🌫️ `backdrop-filter` (the glass effect) is not supported on very old browsers; the card still works without it.
- 🧠 Password strength meter is **not** included (this is sign-in only, not sign-up).

---

## 🔮 Potential Future Enhancements

- [ ] Add a **Sign Up** view with smooth tab transition and password strength meter
- [ ] Hook up to a real backend (e.g. Firebase Auth, Supabase, custom API)
- [ ] Real OAuth integration for Google / GitHub / Apple
- [ ] Add a **light theme** with toggle + saved preference
- [ ] Two-factor authentication (TOTP) screen
- [ ] Magic-link / passwordless flow
- [ ] Internationalization (i18n) for labels and error messages
- [ ] Captcha / rate-limit indicator on repeated failures

---

## 📝 Credits & Attribution

- **Fonts:** [Inter](https://rsms.me/inter/) by Rasmus Andersson, served via [Google Fonts](https://fonts.google.com/).
- **Icons:** Inline SVGs — the eye / eye-off and arrow icons are inspired by the open-source [Feather Icons](https://feathericons.com/) (MIT License).
- **Brand logos** (Google, GitHub, Apple): Used as illustrative placeholders for the social sign-in row. All trademarks belong to their respective owners.
- **Design inspiration:** Modern SaaS login pages from Linear, Vercel, Notion, and Stripe.

---

## 📄 License

This project is released under the [MIT License](https://opensource.org/licenses/MIT). Free to use, modify, and distribute — attribution appreciated but not required.

---

**Made with care — vanilla HTML, CSS & JS, no frameworks.**
