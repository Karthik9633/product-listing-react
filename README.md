# 🛍️ UrbanStore – Product Listing Webpage

🔗 Live Demo:https://karthik9633.github.io/product-listing-react/

UrbanStore is a responsive and user-friendly product listing web application developed using **React** and **Tailwind CSS**.  
This project demonstrates the use of modern frontend development practices such as component-based architecture, state management, conditional rendering, and responsive UI design.

The application was built as part of an academic assignment to showcase practical implementation of React concepts and clean user interface design.

---

## 📖 Project Overview

The Product Listing Application allows users to browse a collection of products displayed in a grid layout.  
Users can search for specific products, filter them based on categories, and sort them by price or rating.

The project uses **mock product data** and does not include backend or database integration, keeping the focus strictly on frontend development and UI logic.

---

## 🎯 Objectives

- Build a structured React application
- Implement reusable components
- Display product data in a grid layout
- Provide search, filter, and sorting functionality
- Design a clean and responsive user interface
- Follow proper project organization and coding standards

---

## ✨ Features

- 📦 Product grid display
- 🔍 Search products by name
- 🗂️ Filter products by category
- ↕️ Sort products by price and rating
- 🛒 Add to Cart button (logs product name to console)
- ❌ Displays “No products found” when search/filter returns empty
- 📱 Fully responsive layout
- ♻️ Reusable and modular React components
- 🎨 Clean and consistent UI using Tailwind CSS
- 🖼️ Uniform product image sizing for visual consistency

---

## 🎨 UI Design Approach

The user interface follows a **minimal and clean design approach** using Tailwind CSS utility classes.  
The layout ensures readability, spacing consistency, and smooth responsiveness across devices.

Key UI considerations:
- Consistent card sizes
- Uniform image dimensions
- Clear call-to-action buttons
- Simple navigation bar and footer
- Easy-to-use filters and search inputs

---

## 🧰 Tech Stack

- **React JS** – Component-based frontend library
- **Tailwind CSS** – Utility-first CSS framework
- **JavaScript (ES6)** – Application logic
- **Vite** – Development build tool

---

## 📁 Project Folder Structure

product-listing-react/ <br>
├─ src/<br>
│ ├─ components/<br>
│ │ ├─ Navbar.jsx # Navigation bar<br>
│ │ ├─ Filters.jsx # Search, filter & sorting controls<br>
│ │ ├─ ProductCard.jsx # Individual product UI<br>
│ │ ├─ ProductGrid.jsx # Product grid layout<br>
│ │ └─ Footer.jsx # Footer section<<br>
│ ├─ data/<<br>
│ │ └─ products.js # Mock product data<<br>
│ ├─ App.jsx # Main application logic<<br>
│ ├─ main.jsx # Application entry point<<br>
│ └─ index.css # Tailwind CSS imports<<br>
├─ public/<<br>
├─ tailwind.config.js<<br>
├─ postcss.config.js<<br>
├─ package.json<<br>
└─ README.md<<br>


---

## ⚙️ Installation & Setup

Follow the steps below to run the project locally:

### 1️⃣ Clone the Repository

git clone https://github.com/USERNAME/product-listing-react.git

cd product-listing-react

npm install

npm run dev



The application will start locally and can be accessed through the browser.

🧠 Functional Explanation
🔍 Search Functionality

The search input dynamically filters products based on the product name as the user types.

🗂️ Category Filtering

Users can select a category from the dropdown to view products belonging only to that category.

↕️ Sorting Options

Products can be sorted based on:

Price (Low to High)

Price (High to Low)

Rating

❌ Empty State Handling

When no products match the selected search or filters, a user-friendly “No products found” message is displayed.

🛒 Add to Cart Button

Each product includes an Add to Cart button that logs the product name to the console, demonstrating user interaction.

🎓 Assignment Requirements Covered

✔ React application setup
✔ Component-based structure
✔ Functional correctness
✔ Reusable components
✔ Tailwind CSS usage
✔ Responsive UI design
✔ Clean project organization

👨‍💻 Author

Karthik B


