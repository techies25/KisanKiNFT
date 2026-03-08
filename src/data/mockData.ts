export const MOCK_FARMERS = [
  {
    id: "F-10293",
    name: "Ramesh Kumar",
    mobile: "+91 98765 43210",
    district: "Nashik, Maharashtra",
    landSize: "4.5 Acres",
    cropType: "Grapes, Onion",
    soilGrade: "A-",
    creditScore: 785
  },
  {
    id: "F-10294",
    name: "Suresh Patel",
    mobile: "+91 87654 32109",
    district: "Surat, Gujarat",
    landSize: "2.1 Acres",
    cropType: "Cotton",
    soilGrade: "B+",
    creditScore: 690
  }
];

export const MOCK_NFTS = [
  {
    nftId: "NFT-7829-AB",
    farmerId: "F-10293",
    farmerName: "Ramesh Kumar",
    blockchainHash: "0x8fB2...3A9c",
    mintDate: "12 Oct 2025",
    status: "Verified" as const,
    score: 785
  },
  {
    nftId: "NFT-9912-XZ",
    farmerId: "F-10294",
    farmerName: "Suresh Patel",
    blockchainHash: "0x4cA1...9B2d",
    mintDate: "15 Oct 2025",
    status: "Minted" as const,
    score: 690
  }
];

export const SYSTEM_METRICS = {
  totalFarmers: "187,492",
  nftsMinted: "142,830",
  activeLoans: "₹4.2B",
  defaultRate: "1.2%"
};

export const TREND_DATA = [
  { name: 'Jan', approvals: 400, requests: 600 },
  { name: 'Feb', approvals: 550, requests: 750 },
  { name: 'Mar', approvals: 620, requests: 800 },
  { name: 'Apr', approvals: 780, requests: 950 },
  { name: 'May', approvals: 900, requests: 1100 },
  { name: 'Jun', approvals: 1150, requests: 1300 },
];
