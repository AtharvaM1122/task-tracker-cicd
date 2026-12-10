pipeline {
    agent any

    stages {
        stage('Checkout Code') {
            steps {
                git branch: 'main', url: 'https://github.com/AtharvaM1122/task-tracker-cicd.git'
            }
        }

        stage('Build & Deploy Containers') {
            steps {
                sh 'docker compose up -d --build'
            }
        }
    }
}