# Incident Alerting and Notification Service

## Overview

This project is a Node.js service for ingesting incident alerts, applying severity-based notification policies, and recording notification outcomes. It is designed around clear domain boundaries so that alert ingestion, incident persistence, notification rules, and external provider integration can evolve independently.

The implementation uses ES modules and follows a lightweight, layered architecture suitable for a machine-coding or backend interview submission.

## Key Features

- Incident ingestion with a dedicated domain model
- Severity-based policy dispatch
- Critical incident phone-call notifications through Exotel
- On-call number lookup by service
- In-memory incident persistence
- Notification status tracking for successful, failed, and skipped events
- Structured application logging with Pino
- Express-based application setup

## Technology Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Logging:** Pino
- **Testing:** Node.js native test runner
- **Module system:** ECMAScript modules

## Project Structure

```text
src/
├── app.js                 # Express application setup
├── server.js              # HTTP server entry point
├── clients/
│   └── exotel.js          # Exotel provider client
├── config/
│   └── onCallConfig.js    # Service-to-on-call phone mappings
├── models/
│   └── incident.js        # Incident and notification status models
├── policies/
│   └── severity.js        # Severity-specific notification policies
├── repositories/
│   └── incidents.js       # In-memory incident repository
└── services/
    └── incident.js        # Incident ingestion orchestration

test/
└── notification-service.test.js
```

## How It Works

1. An alert payload is passed to `IncidentService`.
2. The service creates an `Incident` from the payload.
3. The incident severity is used to select a notification policy.
4. For a critical incident, the policy resolves the on-call number for the service and sends a call through Exotel.
5. The notification result is attached to the incident.
6. The incident is saved through the repository and returned to the caller.

## Domain States

### Incident Status

| Status | Description |
|---|---|
| `TRIGGERED` | The incident has been created and requires processing |
| `NOTIFIED` | A notification has been issued |
| `RESOLVED` | The incident has been resolved |

### Notification Status

| Status | Description |
|---|---|
| `SENT` | The provider accepted and processed the notification |
| `FAILED` | The notification could not be delivered |
| `SKIPPED` | The notification was intentionally not sent |

## Installation

### Prerequisites

- Node.js 18 or later
- npm

### Setup

```bash
npm install
```

## Running the Application

Start the HTTP server with:

```bash
npm start
```

By default, the server listens on port `3000`. A custom port can be configured through the `PORT` environment variable:

```bash
PORT=4000 npm start
```

## Exotel Configuration

The Exotel client requires provider credentials and a base URL. For local development, configure the placeholders in `src/clients/exotel.js` and `src/config/onCallConfig.js`.

```text
EXOTEL_BASE_URL=https://api.exotel.com/v1/Accounts/<account_sid>/Calls/connect
```

Do not commit real account credentials or authentication tokens to source control.

## Testing

Run the test suite with:

```bash
npm test
```

The tests cover notification delivery, provider failures, persisted notification status, input validation, and the HTTP notification flow.

## Design Considerations

- **Separation of responsibilities:** HTTP setup, domain orchestration, persistence, policy rules, and external providers remain independent.
- **Provider abstraction:** Notification policies communicate with a provider client rather than embedding provider behavior in the incident service.
- **Failure handling:** Provider errors are converted into notification outcomes instead of allowing delivery failures to be lost.
- **Extensibility:** Additional severity policies or notification channels can be added without rewriting the ingestion flow.
- **Persistence boundary:** The repository abstraction permits an in-memory implementation today and a database-backed implementation later.