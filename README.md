# AWS 3-Tier Login & Registration Application

A 3-Tier Web Application deployed on AWS using Terraform, Nginx, Spring Boot, and Amazon RDS MySQL.

## Project Overview

This project demonstrates the deployment of a scalable 3-tier web application on AWS. It provides user registration and login functionality using a frontend, backend REST API, and relational database.

The infrastructure is provisioned using Terraform, and Nginx is configured as a reverse proxy to securely route API requests to the backend.

## Architecture

```text
              User / Browser
                    |
                    v
          Frontend - AWS EC2
          Nginx + HTML + CSS + JS
                    |
             HTTP / REST API
                    |
                    v
          Backend - AWS EC2
          Java 17 + Spring Boot
                    |
                    v
             Amazon RDS
                MySQL
```

## Technologies Used

| Category | Technologies |
|---|---|
| Cloud | AWS |
| Infrastructure as Code | Terraform |
| Frontend | HTML, CSS, JavaScript |
| Web Server | Nginx |
| Backend | Java 17, Spring Boot |
| Database | Amazon RDS MySQL |
| Version Control | Git, GitHub |
| Operating System | Ubuntu Linux |

## AWS Services Used

- Amazon EC2 – Frontend and Backend hosting
- Amazon VPC – Network infrastructure
- Public and Private Subnets – Network segmentation
- Security Groups – Network access control
- Amazon RDS – MySQL database hosting
- IAM – AWS identity and access management

## Project Features

- User Registration
- User Login
- REST API integration
- MySQL database connectivity
- Infrastructure provisioning using Terraform
- Nginx reverse proxy configuration
- Frontend and backend hosted on separate EC2 instances
- Database hosted on Amazon RDS

## Project Structure

```text
terraform-3tier/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── nginx.config
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
├── terraform/
│   ├── compute.tf
│   ├── database.tf
│   ├── networks.tf
│   ├── s_g.tf
│   ├── variables.tf
│   ├── outputs.tf
│   ├── versions.tf
│   └── .terraform.lock.hcl
│
├── .gitignore
└── README.md
```

## Deployment Workflow

### 1. Infrastructure Provisioning

Terraform is used to provision AWS infrastructure.

```bash
terraform init
terraform validate
terraform plan
terraform apply
```

### 2. Backend Deployment

- Install Java 17 on Backend EC2.
- Build the Spring Boot application using Maven.
- Configure RDS database connection using environment variables.
- Start the Spring Boot application.

### 3. Frontend Deployment

- Install Nginx on Frontend EC2.
- Deploy HTML, CSS, and JavaScript files.
- Configure Nginx reverse proxy to forward `/api/` requests to the backend private IP.

### 4. Database Configuration

- Create an Amazon RDS MySQL instance.
- Configure database credentials securely.
- Connect the Spring Boot application to RDS.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

## Security Practices

- Used Security Groups to control network traffic.
- Kept the database in a private network.
- Used private IP communication between frontend and backend.
- Configured database credentials through environment variables.
- Excluded sensitive files such as Terraform state, `.tfvars`, `.pem`, and `.env` from Git.

## Learning Outcomes

Through this project, I gained practical experience in:

- AWS infrastructure provisioning using Terraform.
- Deploying frontend and backend applications on separate EC2 instances.
- Configuring Nginx as a reverse proxy.
- Connecting Spring Boot applications to Amazon RDS.
- Implementing REST API communication.
- Managing AWS networking and Security Groups.
- Using Git and GitHub for version control.

## Future Improvements

- Implement Jenkins CI/CD pipeline.
- Configure HTTPS using SSL/TLS.
- Add monitoring using Prometheus and Grafana.
- Improve application authentication and security.
- Implement automated deployment.

## Author

**Om Kute**

- GitHub: https://github.com/Om-Kute
- LinkedIn: https://www.linkedin.com/in/om-kute-19b119270/

---

If you find this project useful, feel free to explore the repository and connect with me!
