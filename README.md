# Book Finder 📚

A modern web application that helps college students like Alex search for books using the Open Library API. Built with React and featuring a clean, responsive design.

## Features

### Core Functionality
- **Multi-field Search**: Search by book title, author name, or subject/genre
- **Rich Book Information**: Display book covers, titles, authors, publication years, and edition counts
- **Interactive Results**: Click-through to Open Library for detailed book information
- **Pagination**: Navigate through search results page by page

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Loading States**: Visual feedback during API requests
- **Error Handling**: Graceful handling of network errors and empty results
- **Modern UI**: Clean, dark-themed interface with smooth animations
- **Accessibility**: Keyboard navigation and screen reader support

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd book-finder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

## Usage

### Searching for Books
1. **By Title**: Enter a book title in the first search field
2. **By Author**: Enter an author's name in the second search field
3. **By Subject**: Enter a genre or subject in the third search field
4. **Combined Search**: Use multiple fields together for more specific results

### Navigation
- Use the **Previous** and **Next** buttons to navigate through result pages
- Each book card shows:
  - Book cover (when available)
  - Title and author
  - Publication year and edition count
  - Subject tags
  - Link to detailed information on Open Library

## Technical Details

### Technology Stack
- **Framework**: React 18
- **Styling**: CSS3 with CSS Variables
- **API**: Open Library Search API
- **State Management**: React useState hooks
- **HTTP Client**: Fetch API

### API Integration
The app uses the Open Library Search API:
- **Endpoint**: `https://openlibrary.org/search.json`
- **Parameters**: `title`, `author`, `subject`, `page`
- **Response**: JSON with book metadata and cover information

### Component Structure
```
src/
├── App.js                 # Main application component
├── components/
│   ├── SearchBar.js       # Search input form
│   ├── BookList.js        # Container for book results
│   └── BookCard.js        # Individual book display
├── App.css               # Minimal component styles
└── index.css             # Global styles and design system
```

## Design Decisions

### User-Centered Design
- **Target User**: Alex, a college student who needs to search for books efficiently
- **Search Flexibility**: Multiple search options to accommodate different use cases:
  - Students often search by title for assigned readings
  - Author search for exploring works by specific writers
  - Subject search for research topics

### Performance Optimizations
- **Lazy Image Loading**: Book covers load asynchronously with fallback handling
- **Efficient State Management**: Minimal re-renders using React hooks
- **Error Boundaries**: Graceful handling of API failures

### Accessibility Features
- **Keyboard Navigation**: Full keyboard support for all interactions
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Color Contrast**: High contrast dark theme for better readability
- **Responsive Design**: Mobile-first approach with fluid layouts

## Available Scripts

### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder.

### `npm run eject`
**Note: This is a one-way operation. Once you eject, you can't go back!**

## Deployment

The app can be easily deployed to:
- **Vercel**: `npm run build` then deploy the `build` folder
- **Netlify**: Connect your Git repository for automatic deployments
- **GitHub Pages**: Use `npm run build` and deploy the build folder
- **CodeSandbox**: Import the project directly

## Future Enhancements

- **Favorites System**: Allow users to save favorite books
- **Advanced Filters**: Filter by publication year, language, availability
- **Reading Lists**: Create and manage custom book collections
- **Book Reviews**: Integration with review APIs
- **Dark/Light Theme Toggle**: User preference for theme selection
- **Search History**: Remember recent searches

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- **Open Library**: For providing free access to book data
- **Internet Archive**: For hosting the Open Library project
- **Create React App**: For the excellent development foundation

---

*Built with ❤️ for Alex and students everywhere who love books.*
