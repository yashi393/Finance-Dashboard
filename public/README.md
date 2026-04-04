# 💸 Finance Analytics Dashboard

A modern, interactive **Personal Finance Dashboard** built using React, designed to help users track income, expenses, and financial trends through intuitive data visualization.

---

## 🚀 Overview

The Finance Analytics Dashboard is a frontend-based application that simulates a real-world fintech dashboard. It allows users to monitor financial activity, analyze spending patterns, and gain meaningful insights using dynamic charts and a clean UI.

This project focuses on **UI/UX design, state management, and data visualization**, making it ideal for demonstrating frontend development skills.

---

## ✨ Features

### 📊 Dashboard Overview
- Summary cards for:
  - Total Balance
  - Total Income
  - Total Expenses
- Dynamic calculations based on transaction data

---

### 💳 Transactions Management
- View all transactions with:
  - Date
  - Category
  - Type (Income/Expense)
  - Amount
- Search functionality for filtering transactions
- Admin-only actions:
  - Add new transactions  
  - Delete transactions  

---

### 📈 Data Visualization
- **Pie Chart** – Category-wise expense breakdown  
- **Line Chart** – Financial trend over time  
- **Bar Chart** – Category expense comparison  
- Fully dynamic and updates in real-time  

---

### 🔐 Role-Based UI (Simulated)
- **User**
  - Can view data only  
- **Admin**
  - Can add and delete transactions  

---

### 💡 Insights Section
- Highlights key financial metrics:
  - Highest spending category  
  - Total expenses  
  - Net balance  

---

### 🎨 UI/UX Highlights
- Modern dark theme design  
- Gradient-based summary cards  
- Clean and structured layout  
- Responsive across devices  
- Smooth hover and interaction effects  

---

## 🛠️ Tech Stack

- **Frontend:** React.js  
- **Styling:** Tailwind CSS  
- **Charts:** Recharts  
- **Build Tool:** Vite  
- **Language:** JavaScript (ES6)

---

## 📂 Project Structure
finance-dashboard/
│
├── src/
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
│
├── public/
├── package.json
└── README.md


---

## ⚙️ Installation & Setup

Follow these steps to run the project locally:

```bash
# Clone the repository
git clone <your-repo-link>

# Navigate to project folder
cd finance-dashboard

# Install dependencies
npm install

# Start development server
npm run dev

📌 Usage
- Switch between User/Admin role using the dropdown
- Admin can:
   - Add new transactions
   - Delete transactions
- Use search bar to filter transactions by category
- View charts and insights for financial analysis

📊 Data Handling
- Transactions are stored in component state
- Real-time calculations for:
   - Income
   - Expenses
   - Balance
- Data is dynamically passed into charts

🚧 Challenges Faced
- Tailwind CSS and PostCSS configuration issues
- Managing dynamic chart updates
- Debugging runtime errors (white screen issues)
- Designing a clean and responsive UI

🔮 Future Enhancements
- Backend integration (Node.js / Firebase)
- Authentication system
- Export reports (CSV/PDF)
- Advanced filtering (date range, category)
- Persistent storage (localStorage / database)


👩‍💻 Author

Yashi Depani
Frontend Developer | Aspiring Data Analyst



📄 License

This project is for educational and evaluation purposes.
