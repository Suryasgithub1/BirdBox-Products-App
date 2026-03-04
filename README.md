Frontend Application 


## 🚀 Technologies Used

### Core Frameworks & Libraries
- **React 19**
- **Vite 7**
- **Tailwind CSS 4**
- **Ant Design (antd)**

### State & Routing
- **Redux Toolkit**: Efficient and scalable global state management.
- **React Router DOM 7**: Seamless client-side routing and navigation.

### Utilities
- **Axios**: Promised-based HTTP client for API interactions.
- **@ant-design/icons**: Consistent iconography throughout the app.
- **ESLint**: Strict linting for maintaining code quality.

## ✨ Key Functionalities

### Inventory Management
- **Product List**: Dynamic table view of all inventory items.
- **Search & Filter**: Real-time search by product name/ID and filtering by 'Active'/'Inactive' status.
- **Sorting**: Sort products by Name and Price (ascending/descending).
- **Add Product**: Interactive modal with form validation to add new items to the list.
- **Item Details**: Detailed views for specific inventory items.

### Product Dispatch (Send Product)
- **Multi-step Flow**: Structured process for sending products to recipients.
- **Success Feedback**: Visual confirmation and summary after a successful dispatch.

### UI & UX Features
- **Responsive Design**: Adapts seamlessly to Desktop, Tablet, and Mobile devices.
- **Persistent Sidebar**: Collapsible navigation on desktop and a sliding drawer on mobile.
- **User Profile**: Integrated user profile and logout functionality in the sidebar.
- **Modern Aesthetics**: Sleek gradients, glassmorphism elements, and smooth micro-animations.

## 🛠️ Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## ✨ Architectural Decisions

The project is built with a focus on speed, scalability, and premium UI:

Vite & React 19: Used Vite for near-instant hot module replacement (HMR) and React 19 for the latest frontend features.
Redux Toolkit: Implemented for global state management. It handles the centralized state for the product inventory and the "send items" workflow, ensuring data consistency across pages.
Ant Design (antd): Utilized for high-quality, pre-built UI components like Modals, Drawers, and Layouts, which provides a professional "enterprise-grade" look and feel.
Tailwind CSS: Used for custom styling and fine-grained control over the layout. It allows for rapid responsive adjustments without writing verbose CSS.
Modular Component Structure: The code is broken down into small, reusable components (e.g., AddProductModal.jsx, SidebarContent.jsx) to keep the codebase maintainable.
Responsive Layout: Implemented a hybrid sidebar system—a persistent Sider on desktop and a slide-out 


## ✨ Known Issues or Limitations

State Persistence: Since there is no backend currently, all changes (like adding a product) are stored in memory and will be lost on page refresh.

Mock Data: The application initializes with a set of mock data for demonstration purposes.

Limited Search: The search functionality is currently basic and only matches exact names or simple substrings.


## ✨ What would be improved with more time

Micro-animations: Enhancing the "WOW" factor with smooth transitions using libraries like Framer Motion.

Automated Testing: Implementing Unit and Integration tests (using React Testing Library) to ensure reliability during future updates.

Dark Mode Persistence: Saving the user's theme preference in localStorage so it persists across sessions.

Authentication: Adding a secure login system (OAuth or JWT) to manage different user accounts.
