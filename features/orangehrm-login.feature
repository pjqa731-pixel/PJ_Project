@orangehrm
Feature: OrangeHRM Login Functionality

  As an OrangeHRM user
  I want to log in to the application
  So that I can access the dashboard


  Scenario: Login with valid credentials

    Given user opens the OrangeHRM login page

    When user enters username "Admin" and password "admin123"

    Then user should be successfully logged in

    And dashboard should be displayed


  Scenario: Login with invalid credentials

    Given user opens the OrangeHRM login page

    When user enters username "Admin" and password "admin1234"

    Then user should see the invalid credentials message

    And user should remain on the login page


  Scenario: Login without entering credentials

    Given user opens the OrangeHRM login page

    When user submits the login form without credentials

    Then required validation messages should be displayed

    And user should remain on the login page