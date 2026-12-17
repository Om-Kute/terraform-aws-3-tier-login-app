
output "vpc_id" {
  value = aws_vpc.main.id
}

output "frontend_public_ip" {
  value = aws_instance.frontend.public_ip
}

output "frontend_private_ip" {
  value = aws_instance.frontend.private_ip
}

output "backend_public_ip" {
  value = aws_instance.backend.public_ip
}

output "backend_private_ip" {
  value = aws_instance.backend.private_ip
}

output "rds_endpoint" {
  value = aws_db_instance.mysql.endpoint
}

output "rds_database_name" {
  value = aws_db_instance.mysql.db_name
}
output "db_password" {
  value     = random_password.db_password.result
  sensitive = true
}