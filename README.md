# CyberShield: Cybersecurity Incident Response and Vulnerability Tracking System

A web-based cybersecurity management platform that centralizes incident management, vulnerability tracking, and security monitoring, with ClamAV-powered malware scanning for uploaded files.

---

## 1. Overview

| Detail | Information |
|---|---|
| **Project Name** | CyberShield |
| **Type** | Web-based cybersecurity system |
| **Domain** | Cybersecurity |
| **Frontend** | React.js |
| **Backend** | Django REST Framework |
| **Malware Scanner** | ClamAV |
| **License** | Academic and educational use |

**Purpose:** Give administrators and users one place to manage incidents, monitor vulnerabilities, assign remediation tasks, and keep security records.

---

## 2. Key Features

| Feature | Description |
|---|---|
| Secure Authentication | Login and registration using JWT |
| User Management | Manage users and role-based permissions |
| Incident Management | Record and manage cybersecurity incidents |
| Vulnerability Tracking | Identify and monitor security vulnerabilities |
| Task Management | Assign and track remediation activities |
| Asset Management | Maintain organizational asset information |
| Dashboard | Overview of security activities and system status |
| File Malware Scanner | Scan uploaded files with ClamAV |
| Notifications | Keep users informed of important activities |
| Reports and Analytics | Generate security reports |
| Audit Logs | Record system activities |

---

## 3. Screens

1. **Dashboard:** summarizes incidents, vulnerabilities, assets, and monitoring information.
2. **File Malware Scanner:** lets users upload files and scan them with ClamAV to flag potentially malicious ones.

---

## 4. Technology Stack

| Technology | Role |
|---|---|
| React.js | Frontend development |
| Tailwind CSS | Responsive UI styling |
| Django REST Framework | Backend API development |
| ClamAV | File malware scanning |
| JWT | Authentication and authorization |
| Database | Data storage and management |

---

## 5. System Modules

1. Authentication and Role-Based Access
2. User Management
3. Incident Management
4. Vulnerability Tracking
5. Task Assignment and Remediation
6. Asset Management
7. Dashboard and Monitoring
8. Search and Filtering
9. Notification Management
10. Reporting and Analytics
11. Audit Log and Activity Tracking
12. Frontend Module

---

## 6. Installation and Setup

**Prerequisites:** Python, Node.js, npm, Git, ClamAV

**Step 1: Clone the repository**
```bash
git clone <repository-url>
cd cybershield
```

**Step 2: Backend setup**
```bash
cd backend
pip install -r requirements.txt
python .\django_admin\manage.py runserver
```
Backend runs at `http://localhost:8000/`

**Step 3: Frontend setup**

Go to the directory containing the frontend `package.json`, then:
```bash
npm install
npm run dev
```
Frontend runs at `http://localhost:5173/`

---

## 7. Security Features

- JWT-based user authentication
- Role-based access control
- Malware detection through ClamAV
- Security incident monitoring
- Vulnerability tracking
- Audit logs and activity monitoring

---

## 8. Future Enhancements

- Real-time threat monitoring
- Automated incident response
- Advanced vulnerability assessment
- Email and real-time notifications
- Integration with additional cybersecurity tools
- Advanced security analytics

---

## 9. License

Developed for academic and educational purposes.

**CyberShield: Strengthening Digital Security Through Smart Monitoring**

---

