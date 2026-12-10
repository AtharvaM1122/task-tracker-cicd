pipeline {
    agent any

    parameters {
        string(name: 'RELEASE_TAG', defaultValue: 'v3.0', description: 'Git tag to deploy')
    }

    stages {
        stage('Verify Tag') {
            steps {
                sh 'git describe --tags --always'
            }
        }

        stage('Build & Deploy Containers') {
            steps {
                sh 'docker compose up -d --build'
            }
        }
    }
}