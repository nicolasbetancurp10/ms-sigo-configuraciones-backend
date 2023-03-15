PROJECT_ID=project_Name
BUCKET_NAME=cm-tf-admin-state
ENV=testing

define get-secret
$(shell gcloud secrets versions access latest --secret=$(1) --project=$(PROJECT_ID))
endef

create-tf-bucket:
	gsutil mb -p $(PROJECT_ID) gs://$(BUCKET_NAME)

versioning-tf-bucket:
	gsutil versioning set on gs://$(BUCKET_NAME)

terraform-create-workspace:
	cd infra && \
		terraform workspace new $(ENV)

terraform-init:
	cd infra && \
		terraform workspace select $(ENV) && \
		terraform init

terraform-plan:
	@cd infra && \
		terraform workspace select $(ENV) && \
		terraform plan \
		-var="project=$(PROJECT_ID)" \

terraform-apply:
	cd infra && \
		terraform workspace select $(ENV) && \
		terraform apply \
		-var="project=$(PROJECT_ID)" \
        -auto-approve

terraform-destroy:
	cd infra && \
		terraform workspace select $(ENV) && \
		terraform destroy \
		-var="project=$(PROJECT_ID)" \
        -auto-approve


