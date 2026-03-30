## ADDED Requirements

### Requirement: Fetch current weather by location ID
The system SHALL fetch current weather data from the QWeather (和风天气) API using a location ID. The API layer MUST abstract the third-party API details behind a clean interface so that the data source can be swapped in the future.

#### Scenario: Successful current weather fetch
- **WHEN** the system requests current weather for a valid location ID
- **THEN** the API returns structured weather data including temperature, feels-like temperature, weather condition text, weather icon code, humidity, wind direction, wind speed, and update time

#### Scenario: API returns error response
- **WHEN** the API request returns a non-success status code or error
- **THEN** the system throws a structured error that the UI layer can handle to display an error message

#### Scenario: Network timeout
- **WHEN** the API request does not respond within 10 seconds
- **THEN** the system aborts the request and returns a timeout error

### Requirement: Fetch multi-day weather forecast by location ID
The system SHALL fetch multi-day (3-day minimum) weather forecast data from the QWeather API using a location ID.

#### Scenario: Successful forecast fetch
- **WHEN** the system requests forecast data for a valid location ID
- **THEN** the API returns an array of daily forecasts, each including date, high temperature, low temperature, day/night weather condition, and weather icon code

### Requirement: Search city/district by name
The system SHALL use the QWeather city lookup API to search for locations by name, returning matching results with their location IDs, full administrative paths (province/city/district), and other metadata.

#### Scenario: Search returns matching results
- **WHEN** the system searches for "海淀"
- **THEN** the API returns a list of matching locations, each with locationId, name, administrative division path (adm1, adm2), and country

#### Scenario: Search returns no results
- **WHEN** the system searches for a nonsense string
- **THEN** the API returns an empty results list

### Requirement: Request caching
The system SHALL cache weather API responses in memory for a configurable duration (default: 30 minutes) to reduce redundant API calls. The same location ID queried within the cache window MUST return the cached response.

#### Scenario: Cached response returned
- **WHEN** user queries weather for a location, and the same location was queried less than 30 minutes ago
- **THEN** the system returns the cached response without making a new API request

#### Scenario: Cache expired
- **WHEN** user queries weather for a location, and the cached data is older than 30 minutes
- **THEN** the system makes a fresh API request and updates the cache

### Requirement: API Key configuration
The system SHALL support configuring the QWeather API Key via environment variable (VITE_QWEATHER_API_KEY). The application MUST display a configuration prompt if no API Key is provided.

#### Scenario: API Key configured via environment variable
- **WHEN** the environment variable VITE_QWEATHER_API_KEY is set
- **THEN** the system uses it for all QWeather API requests

#### Scenario: No API Key configured
- **WHEN** no API Key is found in environment variables
- **THEN** the system displays a setup/configuration page prompting the user to provide their API Key
