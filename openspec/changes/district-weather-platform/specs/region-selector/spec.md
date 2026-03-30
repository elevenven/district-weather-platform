## ADDED Requirements

### Requirement: Three-level cascading region selector
The system SHALL provide a cascading selector component that allows the user to select a region through three levels: Province (省) → City (市) → District (区/县). The selector MUST load region data from local static JSON data for instant response.

#### Scenario: User selects province then city then district
- **WHEN** user opens the region selector and selects a province (e.g., 北京市)
- **THEN** the system displays the cities under that province
- **WHEN** user selects a city (e.g., 北京市)
- **THEN** the system displays the districts under that city
- **WHEN** user selects a district (e.g., 海淀区)
- **THEN** the system triggers a weather data fetch for that district

#### Scenario: Selector shows current selection
- **WHEN** a district is currently selected
- **THEN** the selector displays the full path (e.g., "北京市 / 北京市 / 海淀区") as the current selection

#### Scenario: Region data loads instantly
- **WHEN** user opens the region selector
- **THEN** the province list is available immediately without network requests (loaded from local static data)

### Requirement: Region search functionality
The system SHALL support searching for a region by name within the cascading selector, allowing users to quickly locate a province, city, or district by typing keywords.

#### Scenario: Search for a district by name
- **WHEN** user types "海淀" in the selector's search input
- **THEN** the system displays matching results that include "海淀" (e.g., "北京市 / 北京市 / 海淀区") and the user can click to select it directly

#### Scenario: No search results
- **WHEN** user types a keyword that matches no region
- **THEN** the system displays a "no results found" message

### Requirement: Default region on first visit
The system SHALL display a default region's weather when the user first visits the platform and has no saved favorites or previous selection.

#### Scenario: First visit with no saved data
- **WHEN** user visits the platform for the first time (no localStorage data)
- **THEN** the system defaults to showing weather for 北京市 (Beijing) and displays the region selector with no selection
