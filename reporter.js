const reporter = require('multiple-cucumber-html-reporter');

reporter.generate({
    jsonDir: './reports',
    reportPath: './reports/html-report',

    metadata: {
        browser: {
            name: 'chrome',
            version: 'Latest'
        },

        device: 'Local Test Machine',

        platform: {
            name: 'Windows',
            version: '11'
        }
    },

    reportName: 'OrangeHRM Automation Test Report',

    pageTitle: 'Cucumber Automation Report',

    displayDuration: true,

    displayReportTime: true,

    openReportInBrowser: false
});