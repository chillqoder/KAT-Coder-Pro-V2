# JSON Image Cleaner

A single-page Next.js application that runs entirely in the browser. Upload a JSON file, and the app automatically detects image URLs, validates them client-side, displays cards with previews and statuses, provides filtering tabs and bulk selection actions, and allows downloading a new JSON file containing selected objects.

## Features

- **Drag & drop** or file input for `.json` files
- **Automatic image URL detection** — recursively traverses all nested fields
- **Client-side validation** — uses `new Image()` with 8-second timeout, no external APIs
- **Concurrency control** — max 8 parallel image validations
- **URL caching** — duplicate URLs are validated only once
- **Filter tabs** — All, All valid, Any valid, Some broken, All broken, No images, Selected
- **Bulk selection** — select by tab, by valid status, invert, deselect all
- **Export** — download selected objects as JSON, or copy to clipboard
- **Live metrics** — counters update dynamically

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm run start
```

### Tests

```bash
npm run test
```

## Usage

1. Open the app in your browser
2. Drag & drop a JSON file (or click to browse)
3. If the JSON root is not an array, the app auto-detects the first array node
4. Image URLs are detected and validated automatically
5. Use tabs to filter cards by validation status
6. Select cards using checkboxes or bulk actions
7. Click "Download JSON" to export selected objects

## Technical Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Zustand (state management)
- Vitest (unit tests)

## Project Structure

```
app/
  globals.css
  layout.tsx
  page.tsx
components/
  UploadPanel.tsx
  ImageValidator.tsx
  MetricsPanel.tsx
  TabsBar.tsx
  CardsGrid.tsx
  CardItem.tsx
  ActionBar.tsx
  ModalViewer.tsx
lib/
  utils.ts
  concurrency.ts
  store.ts
samples/
  movies.json
tests/
  utils.test.ts
```

## License

MIT
