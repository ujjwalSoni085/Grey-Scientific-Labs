# Product Management App

A React-based product management application with list/card view toggle, search functionality, add/edit forms, and pagination.

## Features

- **Product List Display**: Toggle between List View (table) and Card View (grid)
- **Search Functionality**: Real-time search with 500ms debounce
- **Add/Edit Products**: Form with validation for Name, Price, Category, Stock, and Description
- **Pagination**: Navigate through products with pagination controls
- **Responsive Design**: Works on desktop and mobile devices
- **In-Memory Storage**: All data stored in memory (no backend required)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Usage

- Use the search box to filter products by name (with 500ms debounce)
- Toggle between List View and Card View using the view toggle buttons
- Click "Add Product" to create a new product
- Click "Edit" on any product to modify it
- Click "Delete" to remove a product (with confirmation)
- Use pagination controls to navigate through products

## Form Fields

- **Name** (required): Product name
- **Price** (required): Product price (number)
- **Category** (required): Product category (dropdown)
- **Stock** (optional): Stock quantity (number)
- **Description** (optional): Product description

All form fields include validation with error messages.

