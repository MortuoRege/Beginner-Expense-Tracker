# Expense Tracker — Frontend (React + Vite + Tailwind)

A modern React frontend for the Expense Tracker application built with Vite and styled with Tailwind CSS.

## Features

- Landing dashboard with quick stats
- Add new expenses with form validation
- View all expenses with stats dashboard and list views
- Real-time filtering by category and search
- Edit and delete expenses with confirmation modals
- Category breakdown with spending percentages
- Responsive design for all devices
- Clean, minimal UI with smooth colors (grey, white, black)

## Tech Stack

- **React 18** — UI library
- **Vite** — Build tool (instant HMR)
- **Tailwind CSS** — Utility-first CSS framework
- **Axios** — HTTP client for API calls

## Setup & Installation

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173` with hot module reloading.

### 3. Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder.

### 4. Preview Production Build

```bash
npm run preview
```

## Configuration

### Backend URL

Edit `src/api.js` to change the backend URL:

```javascript
const API_URL = 'http://localhost:3001' // Change this for production
```

For production with Render/Railway:
```javascript
const API_URL = 'https://your-backend-domain.com'
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx      # Navigation header
│   │   ├── Toast.jsx       # Notification component
│   │   └── Modal.jsx       # Reusable modal
│   ├── pages/
│   │   ├── Home.jsx        # Landing page
│   │   ├── AddExpense.jsx  # Form to add expense
│   │   └── ViewExpenses.jsx # Stats & list view
│   ├── App.jsx             # Main app component
│   ├── api.js              # API client
│   ├── main.jsx            # React entry point
│   └── index.css           # Tailwind styles
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
├── package.json
└── README.md
```

## Key Components

### Pages

**Home** — Landing page with quick stats preview and navigation buttons

**AddExpense** — Form to create new expense with date auto-population

**ViewExpenses** — Dual view:
- Stats Dashboard: Total, count, average, category breakdown
- List View: Filterable expense list with inline edit/delete

### Components

**Header** — Navigation bar with view switching

**Modal** — Reusable modal for edit/delete confirmations

**Toast** — Notification popups for success/error messages

## API Integration

The app uses these endpoints:

- `GET /expenses` — Fetch expenses with optional filters
- `POST /expenses` — Create new expense
- `PUT /expenses/:id` — Update expense
- `DELETE /expenses/:id` — Delete expense
- `GET /expenses/stats/total` — Get overall statistics

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Deployment

### GitHub Pages

1. Build the app: `npm run build`
2. Push `dist/` folder to GitHub (or use deployment action)
3. Enable Pages in repo settings

### Render / Railway

1. Connect your GitHub repo
2. Select frontend folder as root directory
3. Build command: `npm run build`
4. Start command: N/A (static files)
5. Update backend URL in `src/api.js`
6. Deploy

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers

## Troubleshooting

**Backend connection error?**
- Ensure backend is running at `http://localhost:3001`
- Check `src/api.js` has correct URL
- Open browser DevTools (F12) to see network errors

**Styles not loading?**
- Run `npm install` to ensure Tailwind is installed
- Restart dev server: `npm run dev`

**Data not updating?**
- Check browser console for JavaScript errors
- Verify backend API responses in Network tab
- Try refreshing the page

## Color Scheme

The app uses a clean, minimal color palette:
- **Primary**: Blue (#3b82f6)
- **Text**: Dark grey/black (#1f2937, #6b7280)
- **Background**: Light grey (#f3f4f6, #f9fafb)
- **Borders**: Light grey (#d1d5db, #e5e7eb)

No emojis - clean, professional UI.
