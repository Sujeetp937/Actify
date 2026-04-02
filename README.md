# Actify Business — Account Management

A ReactJS application built as part of the Actify frontend task. It implements a fully featured account management table with Redux Toolkit state management, React Hook Form validation, Excel export, sorting, filtering, and mobile responsiveness.

---

## Features

- **Table** with 100 dummy account records, 10 per page
- **Global search** filtering across all columns simultaneously
- **Column sorting** — click any header to toggle ascending / descending
- **Pagination** with go-to-page input
- **Excel export** — exports full data or filtered data only (via `xlsx`)
- **Add / Edit / Delete** accounts
- **React Hook Form** with per-field validation on all inputs
- **Redux Toolkit** for globalised state (data, filter, sort)
- **Mobile responsive** — sidebar drawer, horizontally scrollable table

---

## Tech Stack

| Library | Purpose |
|---|---|
| React 18 | UI framework |
| Redux Toolkit | Global state management |
| React Redux | React bindings for Redux |
| React Hook Form | Form state & validation |
| xlsx | Excel file generation |
| react-scripts | CRA build tooling |

---

## Project Structure

```
src/
├── components/
│   ├── AccountForm.jsx     # Add / edit form (React Hook Form)
│   ├── AccountTable.jsx    # Sortable, filterable, paginated table
│   ├── Modal.jsx           # Reusable modal overlay
│   └── Sidebar.jsx         # Navigation sidebar
├── pages/
│   └── AccountsPage.jsx    # Composes table + modals
├── store/
│   ├── accountsSlice.js    # Redux slice (data, filter, sort actions)
│   └── store.js            # configureStore
├── styles/
│   ├── index.css           # Global reset & shared utilities
│   ├── App.css
│   ├── Sidebar.css
│   ├── AccountTable.css
│   ├── AccountForm.css
│   ├── Modal.css
│   └── AccountsPage.css
├── App.jsx                 # Root component
└── index.js                # Entry point + Redux Provider
```

---

## Getting Started

### Prerequisites

- Node.js >= 16
- npm >= 8

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/actify-accounts.git
cd actify-accounts

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
```

---

## How to Use

| Action | How |
|---|---|
| Search | Type in the search box — filters all columns live |
| Sort | Click any column header — click again to reverse |
| Add account | Click **+ Create**, fill the form, submit |
| Edit account | Click **•••** on a row → Edit |
| Delete account | Click **•••** on a row → Delete |
| Export Excel | Click **Export All ↓ Excel** (or **Export Filtered** when search is active) |
| Pagination | Use ‹ › buttons or type a page number in "Go to page" |

---

## Deployment (GitHub Pages)

```bash
npm install --save-dev gh-pages

# Add to package.json:
# "homepage": "https://YOUR_USERNAME.github.io/actify-accounts"
# "predeploy": "npm run build"
# "deploy": "gh-pages -d build"

npm run deploy
```

---

## License

MIT
