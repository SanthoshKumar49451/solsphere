# Cross-Platform System Utility + Admin Dashboard



## 🎯 Objective
**Solsphere** is a cross-platform system utility that monitors system health and reports data to a centralized admin dashboard.  
This project demonstrates system design, problem-solving, and coding skills using **Node.js, Express, MongoDB, and React**.

---

## 📦 Project Structure

**System Utility (Client)** ✅  
- Node.js application that collects system health data from Windows, macOS, and Linux.  
- Runs as a lightweight background daemon, reporting only changes.

**Backend Server (API + Storage)** 🔁  
- Built with Node.js + Express and MongoDB.  
- Receives system health data from the utility and stores:
  - Machine ID
  - Timestamps
  - Health check results  
- Provides API endpoints for listing machines, filtering, exporting CSV (optional), and receiving reports.

**Admin Dashboard (Frontend)** 🔁  
- React web interface to monitor all reporting machines.  
- Displays latest system metrics, flags configuration issues, shows last check-in time, and supports filtering and sorting.

---

## 1️⃣ System Utility (Client)

**Features:**
- Disk encryption status
- OS update status
- Antivirus presence and status
- Inactivity sleep settings (≤ 10 minutes)
- Runs as a daemon every 15–60 minutes
- Sends updates only on changes

**Installation & Usage:**

git clone https://github.com/SanthoshKumar49451/solsphere.git


# Install dependencies
npm install


