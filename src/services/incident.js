export class IncidentService {

    constructor({ incidentRepository, policies, logger }) {
        this.incidentRepository = incidentRepository;
        this.policies = policies; // mapping the objects on the basis of severity
        this.logger = logger;
    }

    // validation v1 function can be written as a priate function 


    async ingestAlert(payload) {
        // call the first of all the validation v1 function and then call the create incident function

        const incident = new Incident(payload);
        const policy = this.policies[incident.severity];

        
        if (policy) {
            await policy.apply(incident);
        }

        await this.incidentRepository.save(incident);

        // logging should be done here

        return incident;

    }
}