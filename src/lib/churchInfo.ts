export interface ChurchInfo {
  churchName: string;
  membershipSecretaryName: string;
  membershipSecretaryEmail: string;
  churchPhone: string;
}

export const EMPTY_CHURCH_INFO: ChurchInfo = {
  churchName: "",
  membershipSecretaryName: "",
  membershipSecretaryEmail: "",
  churchPhone: "",
};
