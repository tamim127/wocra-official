/** Thrown by provider methods that have no implementation yet. */
export class NotConnectedError extends Error {
  constructor(feature: string) {
    super(`${feature} is not connected yet. Implement it in src/services/wix during the Wix Headless integration.`);
    this.name = 'NotConnectedError';
  }
}
