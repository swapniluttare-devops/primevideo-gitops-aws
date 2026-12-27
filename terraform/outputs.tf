output "cluster_name" {
  value = module.eks.cluster_name
}

output "ecr_repository_url" {
  value = aws_ecr_repository.app.repository_url
}

output "route53_nameservers" {
  value = aws_route53_zone.main.name_servers
}
