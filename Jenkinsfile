
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/pallavibomewar/smart-event-booking-frontend.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t smart-event-frontend:latest .'
            }
        }
    }
}
