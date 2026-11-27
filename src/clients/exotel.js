export class ExotelCallClient {
    constructor({ baseUrl, timeoutMs }) {
        this.baseUrl = baseUrl;
        this.timeoutMs = timeoutMs;
    }

    async makeCall({ to, message }) {
        const url = `${this.baseUrl}?To=${encodeURIComponent(to)}&From=<your_exotel_number>&CallerId=<your_exotel_number>&CallType=trans&Message=${encodeURIComponent(message)}`;
        const payload = {
            to: to,
            message: message
        };

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Basic ' + btoa('<your_account_sid>:<your_auth_token>'),
            },
            body: JSON.stringify(payload),
            timeout: this.timeoutMs,
        });

        // if (response.ok) {
        return response.json();
        // }

    }

    }
}