# Lab 4: New York Times API

## Description
This lab is a web application that fetches and displays the most popular articles from the New York Times Popular Article API. Users can sort by the most viewed, shared, or emailed articles across different time frames.

## Implementation Details

### Data Fetching
For my applicatikon to obtrain the data in the background and update the page I use the Fetch API in my JavaScript.

### API Response
Each request made is followed by a JSON respons of the 20 most popular articles. Five of the top articles are then documented and displayed using Try/Catch for error handling, skipping articles that respond with errors.

