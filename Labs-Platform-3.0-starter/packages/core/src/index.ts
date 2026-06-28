export type VaultRecord = {
  id: string;
  type: "CODE" | "LINK" | "FILE" | "NOTE" | "EMAIL" | "PHONE";
  title: string;
  content: string;
  createdAt: number;
  pinned?: boolean;
  favorite?: boolean;
};
