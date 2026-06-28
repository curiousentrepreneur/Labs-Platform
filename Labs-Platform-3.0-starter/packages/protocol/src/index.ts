export type PairingIntent = {
  deviceName: string;
  publicKey: string;
  nonce: string;
};

export type SyncPacket = {
  kind: "text" | "file" | "image";
  encryptedPayload: string;
  senderFingerprint: string;
};
