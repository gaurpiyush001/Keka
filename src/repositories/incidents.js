export class IncidentRepository {
    constructor( store = []) {
        this.incidents = store;
    }

    async save(incident) {
        const id = this.incidents.findIndex(i => i.incidentId === incident.incidentId);
        if (id !== -1) {
            this.incidents[id] = incident;
        } else {
            this.incidents.push(incident);
        }
        return incident;
    }

    async list(status) {
        // validation for status can be added here
        return this.incidents.filter(i => i.status === status);
    }
}