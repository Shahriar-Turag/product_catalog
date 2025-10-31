# Product Catalog

Single Page Application (SPA) for managing a product catalog, built with Next.js, TypeScript, and Zustand.

## 🧰 Tech Stack

-   **TypeScript** - Type safety
-   **Next.js 16** - React framework
-   **Zustand** - State management
-   **shadcn/ui** - UI components
-   **React Hook Form** - Form management
-   **Zod** - Form validation
-   **Tailwind CSS** - Styling

## 🚀 Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📋 Features

### Core Features

1. **Product List Page (`/products`)**

    - Display all products as cards
    - Like icon for each product (toggle state)
    - Delete icon for products
    - Filtering: all products / favorites only
    - Text truncation for uniform card height
    - Clicking a card opens the product page
    - Pagination of the list

2. **Product Page (`/products/:id`)**

    - Detailed product information
    - Return to catalog button
    - Product editing

3. **Create Product Page (`/create-product`)**
    - Form with field validation
    - Save new product to store

### Bonus Features

-   ✅ **Pagination** of products (12 products per page)
-   ✅ **Editing** existing products
-   ✅ **Additional filters** by category
-   ✅ **Live search** (without submit button)

## 🗂️ Project Structure

```
├── app/
│   ├── products/
│   │   ├── [id]/
│   │   │   ├── page.tsx          # Product page
│   │   │   └── edit/
│   │   │       └── page.tsx      # Edit product
│   │   └── page.tsx              # Product list
│   ├── create-product/
│   │   └── page.tsx              # Create product
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home (redirects to /products)
├── components/
│   └── ui/                       # shadcn/ui components
├── lib/
│   ├── store.ts                  # Zustand store
│   ├── mock-data.ts              # Mock data
│   └── format.ts                 # Formatting (price, date)
└── public/                       # Static files
```

## 📝 Product Data Format

```typescript
interface Product {
	id: string;
	title: string;
	description: string;
	price: number;
	image: string;
	category?: string;
	liked: boolean;
	createdAt: string;
}
```

## 🌍 Localization

The application uses Russian locale standards:

-   Price formatting in rubles (₽)
-   Date formatting according to Russian standard
-   Interface in Russian language

## 🔧 Usage

### Adding a Product

1. Navigate to `/create-product` page
2. Fill out the form with required fields:
    - Title (minimum 3 characters)
    - Description (minimum 10 characters)
    - Price (positive number)
    - Image URL
    - Category (optional)
3. Click "Create Product"

### Editing a Product

1. Open the product page
2. Click the "Edit" button
3. Modify the desired fields
4. Save changes

### Filtering and Search

-   Use search to quickly find products
-   Select "Favorites" filter to show only liked products
-   Select a category to filter by categories

## 📦 Dependencies

Main dependencies:

-   `next`: ^16.0.1
-   `react`: ^19.2.0
-   `react-dom`: ^19.2.0
-   `zustand`: ^5.0.8
-   `react-hook-form`: ^7.65.0
-   `zod`: ^4.1.12
-   `tailwindcss`: ^4

## 🎨 UI Components

The project uses components from shadcn/ui library:

-   Button
-   Card
-   Input
-   Label
-   Select
-   Badge
-   Dialog

## 📄 License

This is a test project for skill assessment.
