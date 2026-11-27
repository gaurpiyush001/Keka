export class CriticalCallPolicy {
  constructor({ exotelClient, OncallMap}) {
    this.exotelClient = exotelClient;
    this.onCallMap = OncallMap;
  }

  async apply(incident) {
    const onCallNumber = this.onCallMap[incident.serviceId];
    const text = "" + `Incident ID: ${incident.incidentId}\n` + `Service ID: ${incident.serviceId}\n` + `Severity: ${incident.severity}\n` + `Title: ${incident.title}\n` + `Description: ${incident.description}\n` + `Dedup Key: ${incident.dedupKey}\n` + `Timestamp: ${incident.timestamp}\n`;

    // validation , to check onc all number is there or not


    try {
        const response = await this.exotelClient.makeCall({
            to: onCallNumber,
            text: text
        });
        incident.setNotifications({
            notificationId: response.notificationId,
            channel: "PHONE",
            providerCallId: response.providerCallId,
            status: response.status,
            lastError: response.lastError
        });
    } catch (error) {
        console.error('Error making call:', error);
        incident.setNotifications({
            notificationId: null,
            channel: "PHONE",
            providerCallId: null,
            status: "FAILED",
            lastError: error.message
        });
        
    }
}
}

// SkipPolicy
// Norecord polity