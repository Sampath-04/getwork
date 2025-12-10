# 🚀 Quick Start Guide - GetWork Frontend

## ⚡ 5-Minute Setup

### Step 1: Prerequisites Check
```bash
node --version    # Should be 20+
npm --version     # Should be 10+
```

### Step 2: Install Dependencies
```bash
cd getwork_frontend
npm install
```

### Step 3: Configure Environment
Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Step 4: Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎯 First Time User Flow

### 1. Landing Page
- Visit `http://localhost:3000`
- Click "Get Started" or "Sign Up"

### 2. Create Account
- Enter name, email, password
- Click "Sign Up"
- Automatically redirected to dashboard

### 3. Create First Project
- Click "New Project" button
- Enter project name and description
- Click "Create Project"

### 4. Add Tasks
- Click on your project card
- Click "New Task" button
- Fill in task details:
  - Title (required)
  - Description (optional)
  - Status (todo/in-progress/done)
  - Priority (low/medium/high)
  - Due Date (optional)
- Click "Create Task"

### 5. Use Filters
- Use search box to search tasks
- Filter by status dropdown
- Filter by priority dropdown
- Click "Clear Filters" to reset

---

## 📊 Understanding the Dashboard

### Stats Cards
- **Total Tasks:** All tasks in the project
- **Completed:** Tasks marked as "done"
- **Pending:** Tasks that are "todo" or "in-progress"

### Task Status
- 🔵 **Todo** - Not started
- 🟡 **In Progress** - Currently working on
- 🟢 **Done** - Completed

### Task Priority
- 🟢 **Low** - Can wait
- 🟡 **Medium** - Important
- 🔴 **High** - Urgent

---


