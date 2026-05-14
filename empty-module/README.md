# React Webpack Setup

This is a React project configured with webpack and Babel.

## Prerequisites

Make sure you have Node.js and npm installed on your system.

## Installation

1. Install the project dependencies:

```bash
npm install
```

This will install all the required dependencies including:

- React and ReactDOM
- Webpack and its related packages
- Babel and its presets for transpiling modern JavaScript
- html-webpack-plugin for handling HTML templates

If you're using TypeScript, you may also need to install the type definitions:

```bash
npm install --save-dev @types/react @types/react-dom
```

## Available Scripts

- `npm start` - Starts the development server
- `npm run build` - Builds the project for production

## Configuration

The project includes:

- Webpack configuration for handling JS/JSX files with Babel
- HTML template handling via html-webpack-plugin
- Development server configuration
- Proper resolution for React components
