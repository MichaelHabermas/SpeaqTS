export interface IRequestData {
    method: 'POST' | 'GET' | 'PATCH' | 'DELETE';
    headers: { 'Content-Type': 'application/json' };
    body: string;
    timeout: number;
}
