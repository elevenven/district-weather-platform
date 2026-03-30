## ADDED Requirements

### Requirement: Save location to favorites
The system SHALL allow users to save the currently selected district/city to a favorites list. The favorite entry MUST include the full region path (province/city/district) and the location identifier needed for weather API queries.

#### Scenario: Add current location to favorites
- **WHEN** user is viewing weather for a district (e.g., 海淀区) and clicks the "Add to Favorites" / star button
- **THEN** the system saves the location to the favorites list and the button state changes to indicate it is already favorited

#### Scenario: Location already in favorites
- **WHEN** user is viewing a location that is already in favorites
- **THEN** the "Add to Favorites" button shows a filled/active state indicating it is already saved

### Requirement: Remove location from favorites
The system SHALL allow users to remove a location from the favorites list.

#### Scenario: Remove from favorites via button
- **WHEN** user clicks the "Remove" / unfilled star button on a favorited location
- **THEN** the system removes that location from the favorites list and updates the UI accordingly

#### Scenario: Remove from favorites list
- **WHEN** user clicks the delete/remove action on an item in the favorites sidebar/list
- **THEN** the system removes that location from favorites and the list updates immediately

### Requirement: View favorites list
The system SHALL display a list of all favorited locations, showing the region name for each entry. Users can click any favorite to quickly switch to viewing that location's weather.

#### Scenario: Click favorite to view weather
- **WHEN** user clicks on a location in the favorites list (e.g., "海淀区")
- **THEN** the system loads and displays the weather for that location, and the region selector updates to reflect the selection

#### Scenario: Empty favorites list
- **WHEN** user has no saved favorites
- **THEN** the system displays a hint message (e.g., "暂无收藏，点击 ⭐ 收藏常用地区")

### Requirement: Persist favorites in localStorage
The system SHALL persist the favorites list in the browser's localStorage so that favorites survive page refreshes and browser restarts.

#### Scenario: Favorites persist after refresh
- **WHEN** user has saved favorites and refreshes the page
- **THEN** the favorites list is restored from localStorage and displays all previously saved locations

#### Scenario: localStorage is unavailable or corrupted
- **WHEN** localStorage is not available or the stored data is corrupted
- **THEN** the system gracefully falls back to an empty favorites list without crashing
