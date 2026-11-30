pipeline {
  agent any

  options {
    timestamps()
  }

  parameters {
    choice(
      name: 'TEST_SUITE',
      choices: [
        'test:master',
        'test:sanity',
        'test:regression',
        'test:e2e',
        'test:api',
        'test:web',
        'test:datadriven',
        'test:smoke'
      ],
      description: 'Select the npm test script to run'
    )
    choice(
      name: 'MODE',
      choices: ['headless', 'headed'],
      description: 'Headed mode requires an interactive Windows agent session'
    )
    string(
      name: 'NOTIFICATION_EMAIL',
      defaultValue: 'mickysweta92@gmail.com',
      description: 'Optional recipient; requires the Jenkins Email Extension plugin'
    )
  }

  environment {
    CI = '1'
    NODE_ENV = 'test'
    TEST_ENVIRONMENT = 'Clone UAT'
    WEB_APP_URL = 'https://cpc-portal-cloned.prm-uat.com/login'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install Dependencies') {
      steps {
        powershell 'npm ci'
      }
    }

    stage('Install Playwright Chrome') {
      steps {
        powershell 'npx playwright install chrome'
      }
    }

    stage('Prepare Report Directories') {
      steps {
        powershell '''
          $paths = @(
            'reports',
            'custom-report',
            'allure-results',
            'allure-report',
            'test-results'
          )

          foreach ($path in $paths) {
            if (Test-Path $path) {
              Remove-Item -Path $path -Recurse -Force
            }
            New-Item -ItemType Directory -Path $path -Force | Out-Null
          }
        '''
      }
    }

    stage('Run Playwright Tests') {
      steps {
        script {
          if (params.MODE == 'headed') {
            powershell "npm run ${params.TEST_SUITE} -- --headed"
          } else {
            powershell "npm run ${params.TEST_SUITE}"
          }
        }
      }
    }
  }

  post {
    always {
      archiveArtifacts(
        artifacts: 'reports/**,custom-report/**,allure-results/**,allure-report/**,test-results/**',
        allowEmptyArchive: true
      )

      junit(
        testResults: 'reports/results.xml',
        allowEmptyResults: true
      )

      allure(
        includeProperties: false,
        results: [[path: 'allure-results']]
      )

      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'reports',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report'
      ])

      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'custom-report',
        reportFiles: '*.html',
        reportName: 'Custom Test Report'
      ])

      script {
        def recipient = params.NOTIFICATION_EMAIL.trim()
        if (recipient) {
          emailext(
            subject: "Jenkins Build: ${env.JOB_NAME} #${env.BUILD_NUMBER} - ${currentBuild.currentResult}",
            body: """<h2>Playwright Test Execution</h2>
              <p><b>Job:</b> ${env.JOB_NAME}</p>
              <p><b>Build:</b> #${env.BUILD_NUMBER}</p>
              <p><b>Status:</b> ${currentBuild.currentResult}</p>
              <p><b>Test suite:</b> ${params.TEST_SUITE}</p>
              <p><b>Mode:</b> ${params.MODE}</p>
              <p><a href="${env.BUILD_URL}">Open Jenkins build and reports</a></p>""",
            to: recipient,
            mimeType: 'text/html'
          )
        }
      }
    }
  }
}
