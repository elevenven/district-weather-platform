## ADDED Requirements

### Requirement: Display current weather details
The system SHALL display the current weather information for the selected district/region, including: temperature (°C), feels-like temperature, weather condition (sunny/cloudy/rainy etc.), weather icon, humidity percentage, wind direction and wind speed, and the last update time.

#### Scenario: View current weather for a selected district
- **WHEN** user selects a district (e.g., 海淀区)
- **THEN** the system displays a weather card showing current temperature, feels-like temperature, weather condition with icon, humidity, wind direction and speed, and the data update time

#### Scenario: Weather data is loading
- **WHEN** user selects a new district and weather data is being fetched
- **THEN** the system displays a loading skeleton/spinner in the weather card area

#### Scenario: Weather data fetch fails
- **WHEN** the weather API request fails (network error, API error)
- **THEN** the system displays an error message with a retry button

### Requirement: Display multi-day weather forecast
The system SHALL display a multi-day (at least 3 days) weather forecast for the selected district, including daily high/low temperatures, weather condition, and weather icon for each day.

#### Scenario: View forecast for selected district
- **WHEN** user has selected a district and current weather is displayed
- **THEN** the system also displays a forecast section below the current weather, showing at least 3 days of future weather with date, high/low temperatures, weather condition icon, and description

#### Scenario: Forecast data unavailable
- **WHEN** forecast data cannot be retrieved for the selected district
- **THEN** the system displays a message indicating forecast is temporarily unavailable

### Requirement: Responsive weather display layout
The system SHALL render the weather display in a responsive layout that adapts to both desktop (≥768px) and mobile (<768px) screen widths.

#### Scenario: Desktop layout
- **WHEN** the viewport width is 768px or greater
- **THEN** the weather card and forecast display in a wider layout with more horizontal space utilization

#### Scenario: Mobile layout
- **WHEN** the viewport width is less than 768px
- **THEN** the weather card and forecast stack vertically and elements resize to fit the narrow screen
