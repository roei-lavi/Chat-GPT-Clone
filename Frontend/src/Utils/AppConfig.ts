// Only the server's address lives here. The AI key is on the server, never in the client.
class AppConfig {
    public readonly apiUrl = "http://localhost:8000/api";
    public readonly conversationsUrl = this.apiUrl + "/conversations";
}

export const appConfig = new AppConfig();
