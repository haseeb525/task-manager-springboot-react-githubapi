# Full-Stack Task Manager Application

A modern, production-grade Full-Stack Task Management system built with **Java 21 Spring Boot** on the backend and **React + Vite + Tailwind CSS** on the frontend, featuring a dynamic **GitHub REST API** developer statistics widget.

---

## Operating System & Environment

This application has been built and verified on **Fedora Workstation 44** (Red Hat Enterprise Linux ecosystem).

* **OS:** Fedora Workstation 44 (Linux x86_64)
* **Kernel:** Linux
* **Shell:** Bash / Terminal

---

##  System Stack & Prerequisites

Before running the application, ensure your environment matches or exceeds the following installed runtimes (verified from system logs):

| Tool / Runtime | Version | Description |
| :--- | :--- | :--- |
| **Node.js** | `v24.18.0` | JavaScript runtime engine |
| **Java JDK** | `21.0.4 LTS` | Eclipse Temurin OpenJDK 21 |
| **Compiler (`javac`)** | `21.0.4` | Java Compiler |
| **Database** | `MySQL 8.4` | Systemd service (`mysqld.service`) |
| **Spring CLI** | `v4.1.0` | Spring Framework tooling |

---

##  Installation Guide (Fedora Workstation 44)

If setting up on a clean Fedora 44 machine, run the following terminal commands to install the necessary toolchain.

### 1. Update Package Manager & Install Core Tools
```bash
sudo dnf update -y
sudo dnf install -y git curl wget unzip
```

### 2. Install Node.js (v24.x)
```bash
sudo dnf install -y nodejs npm
node --version # Output should verify v24.x
```

### 3. Install Java 21 (Temurin / OpenJDK 21) via SDKMAN or DNF
Using **SDKMAN**:
```bash
curl -s "[https://get.sdkman.io](https://get.sdkman.io)" | bash
source "$HOME/.sdkman/bin/sdkman-init.sh"
sdk install java 21.0.4-tem
java -version
```
*Or via Fedora's DNF:*
```bash
sudo dnf install -y java-21-openjdk java-21-openjdk-devel
```

### 4. Install & Configure MySQL Server 8.4
```bash
# Install MySQL Server
sudo dnf install -y community-mysql-server

# Enable and start mysqld service via systemd
sudo systemctl enable --now mysqld

# Verify service status
sudo systemctl status mysqld
```

---

## 🗄 Database Configuration

1. Log into your local MySQL CLI:
   ```bash
   sudo mysql -u root -p
   ```
2. Create the database and set up permissions:
   ```sql
   CREATE DATABASE IF NOT EXISTS task_manager_db;
   SHOW DATABASES;
   EXIT;
   ```

### Database Schema Definition (`tasks` Table)
Spring Data JPA automatically creates or updates the table on startup. The manual DDL schema is as follows:

```sql
CREATE TABLE IF NOT EXISTS tasks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

##  Running the Application

Clone the repository and open two separate terminal tabs to start both services.

```bash
git clone [https://github.com/haseeb525/task-manager-springboot-react-githubapi.git](https://github.com/haseeb525/task-manager-springboot-react-githubapi.git)
cd task-manager
```

### Step 1: Start Backend (`task-manager-backend`)

1. Navigate to the backend folder:
   ```bash
   cd task-manager-backend
   ```
2. Configure credentials in `src/main/resources/application.properties` if your MySQL root password differs:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/task_manager_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true
   spring.datasource.username=root
   spring.datasource.password=root
   spring.jpa.hibernate.ddl-auto=update
   spring.jpa.show-sql=true
   ```
3. Run using the Maven Wrapper:
   ```bash
   ./mvnw spring-boot:run
   ```
   *Backend server will start at:* `http://localhost:8080/api/tasks`

---

### Step 2: Start Frontend (`task-manager-frontend`)

1. In a new terminal tab, navigate to the frontend directory:
   ```bash
   cd task-manager-frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Launch Vite development server:
   ```bash
   npm run dev
   ```
   *Frontend interface will open at:* `http://localhost:5173`

---

##  REST API Summary

| Endpoint | Method | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `/api/tasks` | `GET` | Fetch all tasks | None |
| `/api/tasks/{id}` | `GET` | Fetch task by ID | None |
| `/api/tasks` | `POST` | Create a new task | `{ "title": "...", "description": "..." }` |
| `/api/tasks/{id}` | `PUT` | Update an existing task | `{ "title": "...", "description": "...", "completed": true }` |
| `/api/tasks/{id}/toggle` | `PATCH` | Toggle task completion status | None |
| `/api/tasks/{id}` | `DELETE` | Delete task by ID | None |

---

##  Step 3 Integration: GitHub Profile Stats Widget

The frontend incorporates a dynamic **GitHub REST API** integration component (`GitHubWidget.jsx`).

* **API Endpoint:** `https://api.github.com/users/{username}`
* **Capabilities:** Real-time lookup of public developer metrics including repository counts, followers, and profile details without requiring private token configuration.

---

##  License & Verification

Developed for **I.Q. Technologies Assessment (Ref: IQT-FSD-2026)**.
