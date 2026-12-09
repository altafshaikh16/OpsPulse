pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out OpsPulse source code'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building OpsPulse Docker image'
                sh 'docker compose -p opspulse build'
            }
        }

        stage('Deploy Application') {
            steps {
                echo 'Deploying OpsPulse application'
                sh 'docker compose -p opspulse up -d'
            }
        }

        stage('Verify Deployment') {
            steps {
                echo 'Verifying OpsPulse deployment'
                sh 'docker ps'
                sh 'curl -f http://localhost:8080'
            }
        }
    }

    post {
        success {
            echo 'OpsPulse CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'OpsPulse CI/CD Pipeline failed. Check the console output.'
        }
    }
}
