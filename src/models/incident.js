// // TRIGGERED | NOTIFIED | RESOLVED -- incident status
// SENT | FAILED | SKIPPED - notification status

export const INCIDENT_STATUS = {
  TRIGGERED: "TRIGGERED",
  NOTIFIED: "NOTIFIED",
  RESOLVED: "RESOLVED",
};

export const NOTIFICATION_STATUS = {
  SENT: "SENT",
  FAILED: "FAILED",
  SKIPPED: "SKIPPED",
};


export class Incident {
  constructor({ incidentId, serviceId, severity, title, description, dedupKey, timestamp, status = INCIDENT_STATUS.TRIGGERED, createdAt = new Date() }) {
    this.incidentId = incidentId;
    this.serviceId = serviceId;
    this.severity = severity;
    this.title = title;
    this.description = description;
    this.dedupKey = dedupKey;
    this.timestamp = timestamp;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.notifications = null;
  }

    //   "channel": "PHONE",
    // "status": "SENT",
    // "providerCallId": "CA-7781",
    // "lastError": null
  setNotifications({notificationId, channel, status, providerCallId, lastError}) {
    this.notifications = {
      notificationId,
      channel,
      status,
      providerCallId,
      lastError
    };

    // rules here for if notification status 
  }
}
