pipeline {
    agent any

    environment {
        COMPOSE_PROJECT_NAME = 'opspulse'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out OpsPulse source code'
                checkout scm
            }
        }

        stage('Frontend Build Test') {
            steps {
                dir('frontend') {
                    sh 'npm ci'
                    sh 'npm run build'
                }
            }
        }

        stage('Backend Validation') {
            steps {
                dir('backend') {
                    sh 'python3 -m py_compile config/settings.py'
                    sh 'python3 -m py_compile manage.py'
                }
            }
        }

        stage('Docker Image Build') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Deploy Application') {
            steps {
                sh 'install -m 600 /home/ubuntu/OpsPulse/.env .env'
                sh 'docker compose up -d'
            }
        }

        stage('Verify Deployment') {
            steps {
                sh 'docker compose ps'
                sh 'curl --retry 10 --retry-delay 5 --retry-connrefused -f http://localhost:8080/'
                sh 'curl --retry 10 --retry-delay 5 --retry-connrefused -f http://localhost:8080/api/tickets/'
            }
        }
    }

    post {
        always {
            sh 'rm -f .env'
        }
        success {
            echo 'OpsPulse CI/CD Pipeline completed successfully!'
        }
        failure {
            echo 'OpsPulse CI/CD Pipeline failed. Check the console output.'
        }
    }
}
