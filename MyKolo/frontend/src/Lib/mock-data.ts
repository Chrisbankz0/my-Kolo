export type Group = {
  id: string;
  name: string;
  description: string;
  amount: number;
  frequency: "Daily" | "Weekly" | "Monthly";
  members: number;
  totalSavings: number;
  nextDate: string;
  progress: number;
};

export type Member = {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: "Paid" | "Pending" | "Overdue" | "Partial";
  paid: number;
  outstanding: number;
  avatar: string;
  group: string;
};

export type Contribution = {
  id: string;
  member: string;
  amount: number;
  date: string;
  ref: string;
  status: "Paid" | "Pending" | "Overdue" | "Partial" | "Overpaid";
  method: "Virtual Account" | "Bank Transfer" | "Card" | "USSD";
};

export type Transaction = {
  id: string;
  member: string;
  amount: number;
  txId: string;
  date: string;
  status: "Success" | "Pending" | "Failed";
  channel: "Virtual Account" | "Card" | "Transfer" | "USSD";
};

export const groups: Group[] = [
  {
    id: "g1",
    name: "Balogun Market Traders",
    description: "Weekly savings for market traders on Lagos Island.",
    amount: 5000,
    frequency: "Weekly",
    members: 42,
    totalSavings: 8_400_000,
    nextDate: "Fri, 04 Jul",
    progress: 78,
  },
  {
    id: "g2",
    name: "Grace Chapel Thrift",
    description: "Monthly church cooperative savings.",
    amount: 20000,
    frequency: "Monthly",
    members: 68,
    totalSavings: 16_320_000,
    nextDate: "Mon, 01 Jul",
    progress: 92,
  },
  {
    id: "g3",
    name: "Andela Alumni Ajo",
    description: "Employee cooperative for tech professionals.",
    amount: 50000,
    frequency: "Monthly",
    members: 24,
    totalSavings: 14_400_000,
    nextDate: "Wed, 03 Jul",
    progress: 64,
  },
  {
    id: "g4",
    name: "Iya Ibeji Daily Contribution",
    description: "Neighborhood daily contribution circle.",
    amount: 500,
    frequency: "Daily",
    members: 120,
    totalSavings: 3_600_000,
    nextDate: "Today",
    progress: 45,
  },
  {
    id: "g5",
    name: "Unilag Staff Cooperative",
    description: "University staff monthly savings.",
    amount: 30000,
    frequency: "Monthly",
    members: 156,
    totalSavings: 74_880_000,
    nextDate: "Sat, 05 Jul",
    progress: 88,
  },
  {
    id: "g6",
    name: "Wuse Market Union",
    description: "Weekly cooperative for Abuja traders.",
    amount: 10000,
    frequency: "Weekly",
    members: 88,
    totalSavings: 26_400_000,
    nextDate: "Thu, 03 Jul",
    progress: 72,
  },
];

const names = [
  "Adaeze Okafor",
  "Tunde Balogun",
  "Chinelo Umeh",
  "Ifeanyi Eze",
  "Fatima Bello",
  "Segun Adeyemi",
  "Ngozi Uche",
  "Emeka Nwosu",
  "Aisha Musa",
  "Kunle Ojo",
  "Blessing Ade",
  "Yusuf Ibrahim",
];

export const members: Member[] = names.map((name, i) => ({
  id: `m${i + 1}`,
  name,
  phone: `+234 80${(30000000 + i * 12345).toString().slice(0, 8)}`,
  email: `${name.toLowerCase().replace(/\s/g, ".")}@mykolo.ng`,
  status: (["Paid", "Pending", "Overdue", "Partial"] as const)[i % 4],
  paid: 5000 * ((i % 6) + 1),
  outstanding: [0, 2500, 5000, 10000, 0, 7500][i % 6],
  avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=FFC72C&textColor=111111`,
  group: groups[i % groups.length].name,
}));

export const contributions: Contribution[] = members.slice(0, 10).map((m, i) => ({
  id: `c${i + 1}`,
  member: m.name,
  amount: 5000 + (i % 4) * 2500,
  date: `2026-06-${String(28 - i).padStart(2, "0")}`,
  ref: `MK-${(100000 + i * 731).toString()}`,
  status: (["Paid", "Pending", "Overdue", "Partial", "Overpaid"] as const)[i % 5],
  method: (["Virtual Account", "Bank Transfer", "Card", "USSD"] as const)[i % 4],
}));

export const transactions: Transaction[] = members.map((m, i) => ({
  id: `t${i + 1}`,
  member: m.name,
  amount: 5000 + (i % 6) * 1500,
  txId: `NMB${(9800000 + i * 4123).toString()}`,
  date: `2026-06-${String(29 - (i % 28)).padStart(2, "0")}`,
  status: (["Success", "Pending", "Failed", "Success", "Success"] as const)[i % 5],
  channel: (["Virtual Account", "Card", "Transfer", "USSD"] as const)[i % 4],
}));

export const monthly = [
  { m: "Jan", contributions: 3.2, collection: 82 },
  { m: "Feb", contributions: 4.1, collection: 85 },
  { m: "Mar", contributions: 5.4, collection: 88 },
  { m: "Apr", contributions: 6.2, collection: 90 },
  { m: "May", contributions: 7.8, collection: 91 },
  { m: "Jun", contributions: 9.1, collection: 94 },
  { m: "Jul", contributions: 10.3, collection: 96 },
];

export const memberGrowth = [
  { m: "Jan", members: 120 },
  { m: "Feb", members: 180 },
  { m: "Mar", members: 260 },
  { m: "Apr", members: 340 },
  { m: "May", members: 460 },
  { m: "Jun", members: 598 },
  { m: "Jul", members: 742 },
];

export const completion = [
  { name: "Paid", value: 68, color: "var(--color-success)" },
  { name: "Pending", value: 18, color: "var(--color-warning)" },
  { name: "Overdue", value: 9, color: "var(--color-destructive)" },
  { name: "Partial", value: 5, color: "var(--color-brand)" },
];

export const notifications = [
  { id: 1, type: "success", title: "Contribution Received", body: "Adaeze Okafor paid ₦5,000 into Balogun Market Traders.", time: "2m ago" },
  { id: 2, type: "warning", title: "Payment Reminder", body: "3 members in Grace Chapel Thrift have not contributed this cycle.", time: "1h ago" },
  { id: 3, type: "info", title: "Contribution Due", body: "Weekly contribution for Wuse Market Union is due tomorrow.", time: "3h ago" },
  { id: 4, type: "error", title: "Late Contribution", body: "Emeka Nwosu is 2 days overdue on Andela Alumni Ajo.", time: "1d ago" },
  { id: 5, type: "info", title: "Overpayment", body: "Fatima Bello overpaid by ₦2,000 — credited to next cycle.", time: "2d ago" },
  { id: 6, type: "success", title: "New Member Joined", body: "Kunle Ojo joined Iya Ibeji Daily Contribution.", time: "3d ago" },
];

export const naira = (n: number) =>
  "₦" + n.toLocaleString("en-NG", { maximumFractionDigits: 0 });
