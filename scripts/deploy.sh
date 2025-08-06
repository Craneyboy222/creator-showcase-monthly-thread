#!/bin/bash

# Build the project
./scripts/build.sh

# Configure AWS CLI
aws configure set aws_access_key_id YOUR_ACCESS_KEY
aws configure set aws_secret_access_key YOUR_SECRET_KEY
aws configure set default.region YOUR_REGION

# Deploy to AWS EC2
aws ec2 describe-instances --filters "Name=tag:Name,Values=EnterpriseAppServer" --query "Reservations[].Instances[].InstanceId" --output text
INSTANCE_ID=$(aws ec2 describe-instances --filters "Name=tag:Name,Values=EnterpriseAppServer" --query "Reservations[].Instances[].InstanceId" --output text)

if [ -z "$INSTANCE_ID" ]; then
    echo "No instance found. Please set up the EC2 instance first."
    exit 1
fi

# SCP the build files to the server
scp -i "your-key-pair.pem" -r ./dist/ ec2-user@$INSTANCE_ID:/var/www/enterprise-app

# Restart the application
ssh -i "your-key-pair.pem" ec2-user@$INSTANCE_ID 'sudo systemctl restart enterprise-app'

echo "Deployment complete!"