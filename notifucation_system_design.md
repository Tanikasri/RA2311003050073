## Notification System Design

## Overview
The notification system project was built as a website providing notifications for campus events including jobs, exams, and other events.

## API Implementation
The notification system project was built using the provided API endpoint for notifications and is authenticated using a bearer token.

## Filtering
Filtering was accomplished using buttons depending on which button was clicked, the API was called and passed over the notification_type parameter.

## Pagination
Pagination is achieved through using the page and limit API query parameters where the page is displayed as Next and Previous.

## Priority Algorithm
Prioritising notifications was done first by placement, then by results and lastly by events with sorting done by timestamp.

## Logging Middleware
A one-time logging middleware was created as log.js which logs using stack, level and message to the `/logs` API.

## Error Handling
If there was an error made while calling an API request or returned no notifications from an API request, a notification of 'No notifications' would display.

## Technology Stack

- React (Vite)
- JavaScript
- CSS