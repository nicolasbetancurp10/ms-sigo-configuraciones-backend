export interface AuthTokenProvider {
    getToken(): Promise<string>;
    close(): Promise<void>;
}
