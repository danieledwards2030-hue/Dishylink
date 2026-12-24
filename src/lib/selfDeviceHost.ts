// Which host asks the user to name their own device on the router's roster.
//
// The web dashboard's server sees a proxy hop rather than the browser's own
// address, so there the user names the device. Hosts that resolve the viewer themselves (see
// lib/selfIdentity) bind nothing here, and the setting does not render for them.

export interface SelfDeviceBinding {
  read: () => Promise<number | null>;
  /** Null clears the choice, which withdraws the pause control from every row. */
  write: (clientId: number | null) => Promise<void>;
}

let binding: SelfDeviceBinding | null = null;

/** Called once by a host entry point, before the UI renders. */
export function setSelfDeviceHost(hostBinding: SelfDeviceBinding): void {
  binding = hostBinding;
}

export function selfDeviceHost(): SelfDeviceBinding | null {
  return binding;
}
