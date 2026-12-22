module.exports = {
    default: {
        paths: [
            'features/**/*.feature'
        ],

        requireModule: [
            'tsx/cjs'
        ],

        require: [
            'features/support/**/*.ts',
            'features/step_definitions/**/*.ts'
        ],

        format: [
            'progress',
            'json:reports/cucumber-report.json'
        ],

        publishQuiet: true
    }
};