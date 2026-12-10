pipeline {
    agent any

    stages {
        stage('Checkout Tag') {
            steps {
                checkout([
                    $class: 'GitSCM',
                    branches: [[name: "refs/tags/${params.RELEASE_TAG}"]],
                    userRemoteConfigs: [[url: 'https://github.com/AtharvaM1122/task-tracker-cicd.git']]
                ])
            }
        }

        stage('Build & Deploy Containers') {
            steps {
                sh 'docker compose up -d --build'
            }
        }
    }
}