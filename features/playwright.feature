Feature: Playwright documentation
  As a Playwright learner
  I want to navigate the documentation
  So that I can find installation instructions

  Scenario: Open the Get started guide
    Given I open the Playwright documentation
    When I follow the Get started link
    Then I should see the Installation heading
