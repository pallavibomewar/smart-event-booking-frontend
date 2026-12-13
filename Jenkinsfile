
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
                sh 'docker build -t smart-event-frontend-test:latest .'
            }
        }

        stage('Deploy to Application EC2') {
            steps {
                withCredentials([
                    sshUserPrivateKey(
                        credentialsId: 'app-ec2-ssh',
                        keyFileVariable: 'SSH_KEY',
                        usernameVariable: 'SSH_USER'
                    )
                ]) {
                    sh '''
                        set -e

                        mkdir -p ~/.ssh
                        chmod 700 ~/.ssh
                        ssh-keyscan -H 3.25.167.53 >> ~/.ssh/known_hosts

                        docker save smart-event-frontend-test:latest | gzip | \
                        ssh -i "$SSH_KEY" "$SSH_USER@3.25.167.53" \
                        'gunzip | sudo docker load'

                        ssh -i "$SSH_KEY" "$SSH_USER@3.25.167.53" '
                            sudo docker rm -f event-frontend-test || true
                            sudo docker run -d \
                              --name event-frontend-test \
                              --restart unless-stopped \
                              --add-host=host.docker.internal:host-gateway \
                              -p 8082:80 \
                              smart-event-frontend-test:latest
                        '
                    '''
                }
            }
        }
    }
}

