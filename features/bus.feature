Feature: Bus Booking
  Scenario: Search buses
    Given User is on homepage
    When User enters "Hyderabad" and "Bangalore"
    And User selects journey date
    And User clicks search
    Then Bus results should be displayed
