SpendWise – Personal Finance Tracker
SpendWise is a MERN stack-based personal finance management application designed to help users track income, manage expenses, monitor their balance, and understand their spending habits.

Features
- Dashboard: View total balance, income, and expenses.
- Transaction Management: Add, edit, and delete transactions.
- Expense Tracking: Organize expenses by categories.
- Analytics: Visualize category-wise expenses using charts.
- Recent Transactions: View your latest financial activities.
- Responsive Interface: Clean and user-friendly dashboard.

Technology Stack

Frontend
- React.js
- JavaScript
- CSS
- Vite
- Recharts
- Axios
- Lucide React

Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

Project Structure

SpendWise/
│
├── backend/
│   ├── modules/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── package.json
└── README.md

Installation and Setup

1. Clone the repository
git clone https://github.com/SuhaniAmbre01/SpendWise.git
cd SpendWise

2. Backend Setup
cd backend
npm install
Create a ".env" file using ".env.example" and configure your MongoDB connection string and port.
Start the backend using the start script configured in "backend/package.json".

3. Frontend Setup
Open another terminal:
cd frontend
npm install
npm run dev

Open the local URL displayed by Vite in your browser.

Environment Variables

Configure the following variables in "backend/.env":

MONGO_URI=your_mongodb_connection_string
PORT=5000

Never upload your actual ".env" file or database credentials to GitHub.

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Transactions
![Transactions](screenshots/transaction_spendwise.png)
![Transactions Details](screenshots/transactions_spendwise2.png)

### Analytics
![Analytics](screenshots/analytics_spendwise1.png)
![Analytics Details](screenshots/analytics_spendiwise2.png)

Development Assistance
GitHub Copilot Chat was used for development assistance and code review.

## AI Development Experience – Code0
Code0 was used as an AI-assisted development tool during the development of SpendWise.
1. Project Analysis: Assisted in understanding the project structure and MERN architecture.
2. Frontend Development: Helped understand React components and frontend functionality.
3. Backend Development: Assisted in understanding Express APIs and backend operations.
4. Database Integration: Helped understand MongoDB connectivity and transaction management.
5. Debugging: Assisted in identifying errors and suggesting possible solutions.
All suggestions were reviewed, and application functionality was independently tested.

Future Improvements
- User authentication
- Monthly spending reports
- Budget management
- Export financial reports
- Improved data visualization

Author
Developed as a MERN Stack project.
