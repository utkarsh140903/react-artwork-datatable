# Artwork Data Table

A React TypeScript application built with Vite that displays artwork data from the Art Institute of Chicago API using PrimeReact DataTable with advanced features.

## Features

- **Server-side Pagination**: Fetches data from API on each page change
- **Row Selection**: Individual row selection with checkboxes
- **Select All**: Checkbox to select/deselect all rows on current page
- **Custom Row Selection**: Overlay panel to select a specific number of rows
- **Persistent Selection**: Selection state maintained across page changes
- **Loading States**: Shows loading spinner during API calls
- **Error Handling**: Toast notifications for errors
- **Responsive Design**: Clean, modern UI with PrimeReact theming

## Technology Stack

- **React 19** with TypeScript
- **Vite** for build tooling
- **PrimeReact** for UI components
- **Art Institute of Chicago API** for artwork data

## API Endpoints

- Base URL: `https://api.artic.edu/api/v1/artworks`
- Fields: `id`, `title`, `place_of_origin`, `artist_display`, `inscriptions`, `date_start`, `date_end`

## Project Structure

```
src/
├── components/
│   └── ArtworkDataTable.tsx    # Main DataTable component
├── services/
│   └── artworkService.ts       # API service functions
├── types/
│   └── artwork.ts             # TypeScript interfaces
├── App.tsx                    # Root component
└── main.tsx                  # Entry point
```

## Key Requirements Met

✅ React app created with Vite  
✅ TypeScript implementation  
✅ PrimeReact DataTable component  
✅ Server-side pagination (API called on each page change)  
✅ Row selection with checkboxes  
✅ Custom row selection panel with overlay  
✅ Selection persistence across page changes  
✅ No memory issues (only current page data stored)  
✅ Loading states and error handling  

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Selection Logic

The application implements sophisticated selection logic:

1. **Individual Selection**: Users can select/deselect rows individually
2. **Select All**: Checkbox in header selects/deselects all rows on current page
3. **Custom Selection**: Overlay panel allows selecting first N rows globally
4. **Persistence**: Selected/deselected state maintained when switching pages
5. **Memory Efficient**: Only tracks selection state, not all fetched data

## Deployment Ready

The application is ready for deployment on platforms like Netlify, Cloudflare, or any static hosting service.
