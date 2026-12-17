
# Generate database password
resource "random_password" "db_password" {
  length  = 24
  special = false
}

# RDS subnet group
resource "aws_db_subnet_group" "main" {
  name = "${var.project_name}-db-subnet"

  subnet_ids = [
    aws_subnet.private_1.id,
    aws_subnet.private_2.id
  ]

  tags = {
    Name = "${var.project_name}-db-subnet"
  }
}

# MySQL RDS
resource "aws_db_instance" "mysql" {
  identifier = "${var.project_name}-mysql"

  engine         = "mysql"
  instance_class = "db.t3.micro"

  allocated_storage     = 20
  max_allocated_storage = 20
  storage_type          = "gp3"
  storage_encrypted     = true

  db_name  = "login_app"
  username = "appadmin"
  password = random_password.db_password.result

  db_subnet_group_name   = aws_db_subnet_group.main.name
  vpc_security_group_ids = [aws_security_group.database_sg.id]

  publicly_accessible = false

  multi_az                = false
  backup_retention_period = 0

  auto_minor_version_upgrade = true
  deletion_protection        = false
  skip_final_snapshot        = true

  tags = {
    Name = "${var.project_name}-mysql"
    Tier = "Database"
  }
}
