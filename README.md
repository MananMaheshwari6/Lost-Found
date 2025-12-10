# 🧾 Lost-Found – Full Stack Lost & Found Management System (Oracle SQL + Node.js)

Lost-Found is a **full-stack web application** built to help users report **Lost** or **Found** items within a college or organizational campus.  
The system lets users submit item details, stores them in an **Oracle SQL database**, and provides a clean frontend for interacting with the system.

This project was developed by **Manan Maheshwari** and **Karan Singh Dhanik**.

---

## 🚀 Features

### 🔹 Report Lost Items
Users can submit:
- Item name  
- Description  
- Last seen location  
- Contact details  
- Date & time  

### 🔹 Report Found Items
Users who find an item can submit:
- What was found  
- Where  
- Contact info for return  

### 🔹 SQL Database Integration
- All Lost & Found entries are stored in **Oracle Database**  
- Backend communicates using `oracledb` Node.js driver  
- Custom tables must be created manually before first use  

### 🔹 Local Deployment
This app runs **locally only** (no hosting/server deployment).

---

## 🧰 Tech Stack

### **Frontend**
- HTML  
- CSS  
- JavaScript  

### **Backend**
- Node.js  
- Express.js  
- oracledb (Oracle DB driver)

### **Database**
- Oracle Database XE  
- SQL tables for Lost + Found items  


## 🗄️ Database Setup (Required Before Running)

You MUST create an Oracle database and required tables manually.

▶️ Running the Project
1. Install dependencies
npm install

2. Start backend server
node server.js

3. Open frontend

🔮 Future Improvements

Add authentication (login/signup)

Add image upload for items

Create admin dashboard

Add notifications or email verification

Deploy backend using Docker + Oracle Cloud
