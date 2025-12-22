export interface Payslip {
  id: string;
  month: string;
  year: string;
  netPay: number;
  earnings: number;
  deductions: number;
  paymentDate: string;
  status: "Paid" | "Processing";
  earningsBreakdown?: { label: string; amount: number }[];
  deductionsBreakdown?: { label: string; amount: number }[];
}

export const MOCK_PAYSLIPS: Payslip[] = [
  {
    id: "1",
    month: "November",
    year: "2025",
    netPay: 85400,
    earnings: 95000,
    deductions: 9600,
    paymentDate: "30 Nov 2025",
    status: "Paid",
    earningsBreakdown: [
      { label: "Basic Salary", amount: 45000 },
      { label: "HRA", amount: 22500 },
      { label: "Special Allowance", amount: 20000 },
      { label: "Transport Allowance", amount: 7500 },
    ],
    deductionsBreakdown: [
      { label: "Provident Fund", amount: 5400 },
      { label: "Professional Tax", amount: 200 },
      { label: "Income Tax", amount: 4000 },
    ],
  },
  {
    id: "2",
    month: "October",
    year: "2025",
    netPay: 85400,
    earnings: 95000,
    deductions: 9600,
    paymentDate: "31 Oct 2025",
    status: "Paid",
    earningsBreakdown: [
      { label: "Basic Salary", amount: 45000 },
      { label: "HRA", amount: 22500 },
      { label: "Special Allowance", amount: 20000 },
      { label: "Transport Allowance", amount: 7500 },
    ],
    deductionsBreakdown: [
      { label: "Provident Fund", amount: 5400 },
      { label: "Professional Tax", amount: 200 },
      { label: "Income Tax", amount: 4000 },
    ],
  },
  {
    id: "3",
    month: "September",
    year: "2025",
    netPay: 82100,
    earnings: 92000,
    deductions: 9900,
    paymentDate: "30 Sep 2025",
    status: "Paid",
    earningsBreakdown: [
      { label: "Basic Salary", amount: 44000 },
      { label: "HRA", amount: 22000 },
      { label: "Special Allowance", amount: 18500 },
      { label: "Transport Allowance", amount: 7500 },
    ],
    deductionsBreakdown: [
      { label: "Provident Fund", amount: 5280 },
      { label: "Professional Tax", amount: 200 },
      { label: "Income Tax", amount: 4420 },
    ],
  },
  {
    id: "4",
    month: "August",
    year: "2025",
    netPay: 82100,
    earnings: 92000,
    deductions: 9900,
    paymentDate: "31 Aug 2025",
    status: "Paid",
    earningsBreakdown: [
      { label: "Basic Salary", amount: 44000 },
      { label: "HRA", amount: 22000 },
      { label: "Special Allowance", amount: 18500 },
      { label: "Transport Allowance", amount: 7500 },
    ],
    deductionsBreakdown: [
      { label: "Provident Fund", amount: 5280 },
      { label: "Professional Tax", amount: 200 },
      { label: "Income Tax", amount: 4420 },
    ],
  },
  {
    id: "5",
    month: "July",
    year: "2025",
    netPay: 78000,
    earnings: 85000,
    deductions: 7000,
    paymentDate: "31 Jul 2025",
    status: "Paid",
    earningsBreakdown: [
      { label: "Basic Salary", amount: 40000 },
      { label: "HRA", amount: 20000 },
      { label: "Special Allowance", amount: 17500 },
      { label: "Transport Allowance", amount: 7500 },
    ],
    deductionsBreakdown: [
      { label: "Provident Fund", amount: 4800 },
      { label: "Professional Tax", amount: 200 },
      { label: "Income Tax", amount: 2000 },
    ],
  },
];
