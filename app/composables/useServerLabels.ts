const banTypes: Record<string, string> = {
  account: "Account",
  ip: "IP",
  machine: "Machine",
  super: "Super",
};

const orderStatuses: Record<string, string> = {
  created: "Created",
  legacy_created: "Created",
  pending: "Pending",
  completed: "Completed",
  cancelled: "Cancelled",
  voided: "Voided",
  failed: "Failed",
  review: "Review",
};

const applicationStatuses: Record<string, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

const roomStates: Record<string, string> = {
  open: "Open",
  locked: "Locked",
  password: "Password",
  invisible: "Invisible",
};

const currencies: Record<string, string> = {
  credits: "Credits",
  duckets: "Duckets",
  diamonds: "Diamonds",
  points: "Points",
};

export function useServerLabels() {
  const { t } = useLocale();

  function label(labels: Record<string, string>) {
    return (value: string | null | undefined): string => {
      const known = labels[(value || "").toLowerCase()];

      return known ? t(known) : value || "";
    };
  }

  return {
    banType: label(banTypes),
    orderStatus: label(orderStatuses),
    applicationStatus: label(applicationStatuses),
    roomState: label(roomStates),
    currencyLabel: label(currencies),
  };
}
