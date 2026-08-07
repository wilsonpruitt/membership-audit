import Papa from "papaparse";
import { genId } from "./id";
import type { Member, MembershipType, RemovalReason } from "./types";

// Real-world rosters come out of a dozen different ChMS exports with a dozen different
// header conventions. Match forgivingly on normalized header text rather than requiring
// an exact schema.
function normalize(header: string): string {
  return header.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const FIELD_ALIASES: Record<string, string> = {
  name: "name",
  fullname: "name",
  membername: "name",
  membershiptype: "membershipType",
  type: "membershipType",
  dateofbirth: "dateOfBirth",
  dob: "dateOfBirth",
  birthdate: "dateOfBirth",
  placeofbirth: "placeOfBirth",
  address: "address",
  dateofbaptism: "dateOfBaptism",
  baptismdate: "dateOfBaptism",
  baptizingpastor: "baptizingPastor",
  sponsors: "sponsors",
  dateofconfirmation: "dateOfConfirmation",
  confirmationdate: "dateOfConfirmation",
  confirmingpastor: "confirmingPastor",
  transferindate: "transferInDate",
  dateofreception: "transferInDate",
  sendingchurch: "sendingChurch",
  receivingpastor: "receivingPastor",
  transferoutdate: "transferOutDate",
  dateoftransfer: "transferOutDate",
  receivingchurch: "receivingChurch",
  receivingchurchaddress: "receivingChurchAddress",
  removaldate: "removalDate",
  dateofremoval: "removalDate",
  removalreason: "removalReason",
  reasonforremoval: "removalReason",
  removalreasondetail: "removalReasonDetail",
  restorationdate: "restorationDate",
  restoringpastor: "restoringPastor",
  dateofdeath: "dateOfDeath",
  funeraldate: "funeralDate",
  funeralplace: "funeralPlace",
  burialplace: "burialPlace",
  officiatingpastor: "officiatingPastor",
  notes: "notes",
  lastactivitydate: "lastActivityDate",
  lastattendance: "lastActivityDate",
};

const MEMBERSHIP_TYPE_ALIASES: Record<string, MembershipType> = {
  professing: "Professing",
  professingmember: "Professing",
  baptized: "Baptized",
  baptizedmember: "Baptized",
};

const REMOVAL_REASON_ALIASES: Record<string, RemovalReason> = {
  removedbychargeconferenceaction: "RemovedByChargeConferenceAction",
  removedbychargeconference: "RemovedByChargeConferenceAction",
  withdrawnundercharges: "WithdrawnUnderCharges",
  memberrequestedwithdrawal: "MemberRequestedWithdrawal",
  requestedwithdrawal: "MemberRequestedWithdrawal",
  withdrawn: "MemberRequestedWithdrawal",
  transferout: "TransferOut",
  transferred: "TransferOut",
  deceased: "Deceased",
  death: "Deceased",
};

export interface RosterParseResult {
  members: Member[];
  warnings: string[];
}

export async function parseRosterCsv(file: File): Promise<RosterParseResult> {
  const text = await file.text();
  return parseRosterCsvText(text);
}

export function parseRosterCsvText(text: string): RosterParseResult {
  const warnings: string[] = [];
  const parsed = Papa.parse<Record<string, string>>(text, {
    header: true,
    skipEmptyLines: true,
  });

  if (parsed.errors.length > 0) {
    for (const err of parsed.errors) {
      warnings.push(`Row ${err.row ?? "?"}: ${err.message}`);
    }
  }

  const headerMap = new Map<string, string>();
  for (const rawHeader of parsed.meta.fields ?? []) {
    const field = FIELD_ALIASES[normalize(rawHeader)];
    if (field) {
      headerMap.set(rawHeader, field);
    } else {
      warnings.push(`Column "${rawHeader}" didn't match a known field — ignored.`);
    }
  }

  if (!Array.from(headerMap.values()).includes("name")) {
    warnings.push(
      'No "Name" column recognized — every row needs a name to import.'
    );
  }

  const members: Member[] = [];
  parsed.data.forEach((row, index) => {
    const record: Partial<Member> & { name?: string } = {};
    for (const [rawHeader, field] of headerMap.entries()) {
      const value = row[rawHeader]?.trim();
      if (!value) continue;
      if (field === "membershipType") {
        const mapped = MEMBERSHIP_TYPE_ALIASES[normalize(value)];
        if (mapped) {
          record.membershipType = mapped;
        } else {
          warnings.push(
            `Row ${index + 2}: unrecognized membership type "${value}" — left blank, needs manual review.`
          );
        }
      } else if (field === "removalReason") {
        const mapped = REMOVAL_REASON_ALIASES[normalize(value)];
        if (mapped) {
          record.removalReason = mapped;
        } else {
          record.removalReasonDetail = record.removalReasonDetail
            ? `${record.removalReasonDetail}; ${value}`
            : value;
        }
      } else {
        (record as Record<string, string>)[field] = value;
      }
    }

    if (!record.name) {
      warnings.push(`Row ${index + 2}: skipped — no name.`);
      return;
    }
    if (!record.membershipType) {
      warnings.push(
        `Row ${index + 2} (${record.name}): no recognized membership type — defaulted to Professing, verify manually.`
      );
      record.membershipType = "Professing";
    }

    members.push({
      id: genId("member"),
      name: record.name,
      membershipType: record.membershipType,
      dateOfBirth: record.dateOfBirth,
      placeOfBirth: record.placeOfBirth,
      address: record.address,
      dateOfBaptism: record.dateOfBaptism,
      baptizingPastor: record.baptizingPastor,
      sponsors: record.sponsors,
      dateOfConfirmation: record.dateOfConfirmation,
      confirmingPastor: record.confirmingPastor,
      transferInDate: record.transferInDate,
      sendingChurch: record.sendingChurch,
      receivingPastor: record.receivingPastor,
      transferOutDate: record.transferOutDate,
      receivingChurch: record.receivingChurch,
      receivingChurchAddress: record.receivingChurchAddress,
      removalDate: record.removalDate,
      removalReason: record.removalReason,
      removalReasonDetail: record.removalReasonDetail,
      restorationDate: record.restorationDate,
      restoringPastor: record.restoringPastor,
      dateOfDeath: record.dateOfDeath,
      funeralDate: record.funeralDate,
      funeralPlace: record.funeralPlace,
      burialPlace: record.burialPlace,
      officiatingPastor: record.officiatingPastor,
      notes: record.notes,
      lastActivityDate: record.lastActivityDate,
    });
  });

  return { members, warnings };
}

export function membersToCsv(members: Member[]): string {
  return Papa.unparse(
    members.map((m) => ({
      Name: m.name,
      "Membership Type": m.membershipType,
      "Date of Birth": m.dateOfBirth ?? "",
      Address: m.address ?? "",
      "Date of Baptism": m.dateOfBaptism ?? "",
      "Date of Confirmation": m.dateOfConfirmation ?? "",
      "Transfer In Date": m.transferInDate ?? "",
      "Sending Church": m.sendingChurch ?? "",
      "Transfer Out Date": m.transferOutDate ?? "",
      "Receiving Church": m.receivingChurch ?? "",
      "Removal Date": m.removalDate ?? "",
      "Removal Reason": m.removalReason ?? "",
      "Removal Reason Detail": m.removalReasonDetail ?? "",
      "Restoration Date": m.restorationDate ?? "",
      "Date of Death": m.dateOfDeath ?? "",
      "Last Activity Date": m.lastActivityDate ?? "",
      Notes: m.notes ?? "",
    }))
  );
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
