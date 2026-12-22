// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { Network } from "@bchconnect/core";
import type { WalletConnectChain } from "./types.js";

/**
 * The chain id a session uses on each network.
 *
 * @internal
 */
export const chains: Readonly<Record<Network, WalletConnectChain>> = {
	mainnet: "bch:bitcoincash",
	chipnet: "bch:bchtest",
	regtest: "bch:bchreg",
};
