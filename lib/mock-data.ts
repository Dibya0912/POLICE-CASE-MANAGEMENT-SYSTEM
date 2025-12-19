export interface Case {
  id: string
  caseNumber: string
  caseName: string
  description: string
  district: string
  deadline: string
  status: "active" | "solved" | "under-review"
  assignedStations: string[]
  referenceImages?: string[]
  referenceVideos?: string[]
  createdAt: string
}

export interface Submission {
  id: string
  caseId: string
  caseNumber: string
  officerId: string
  officerName: string
  leaderName: string
  supporters: string[]
  description: string
  photos: string[]
  videos: string[]
  timestamp: string
  policeStation: string
  district: string
  systemScore: number
  depthScore?: number
  accuracyScore?: number
  practicalScore?: number
  status: "pending" | "evaluated" | "flagged"
  flagReason?: string
  inquiryVerdict?: "genuine" | "suspicious" | "guilty"
}

export interface Officer {
  id: string
  name: string
  email: string
  district: string
  policeStation: string
  points: number
  rank: number
  districtRank: number
  penaltyCount: number
  solvedCases: number
  activeCases: number
  penalties?: Penalty[]
}

export interface Penalty {
  id: string
  reason: string
  pointsDeducted: number
  date: string
  caseNumber: string
  verdict: "credit-theft" | "malicious" | "false-submission"
}

export interface Message {
  id: string
  from: string
  fromId: string
  to: "admin"
  subject: string
  message: string
  timestamp: string
  reply?: string
  replyTimestamp?: string
  type: "query" | "complaint" | "credit-theft"
}

// Mock Cases Data
export const mockCases: Case[] = [
  {
    id: "1",
    caseNumber: "CASE-2025-001",
    caseName: "Downtown Robbery Investigation",
    description: "Armed robbery at Central Bank. Multiple suspects, need evidence collection.",
    district: "Central District",
    deadline: "2025-12-30",
    status: "active",
    assignedStations: ["Central District Central Station", "Central District North Station"],
    referenceImages: ["/bank-robbery-scene.jpg"],
    createdAt: "2025-12-10",
  },
  {
    id: "2",
    caseNumber: "CASE-2025-002",
    caseName: "Cyber Fraud Case",
    description: "Large-scale cyber fraud affecting multiple victims. Digital evidence required.",
    district: "North District",
    deadline: "2025-12-28",
    status: "active",
    assignedStations: ["North District Central Station"],
    referenceImages: ["/computer-fraud-investigation.jpg"],
    createdAt: "2025-12-11",
  },
  {
    id: "3",
    caseNumber: "CASE-2025-003",
    caseName: "Vehicle Theft Ring",
    description: "Organized vehicle theft operation. Need surveillance footage and witness statements.",
    district: "Central District",
    deadline: "2025-12-25",
    status: "under-review",
    assignedStations: ["Central District Central Station"],
    createdAt: "2025-12-08",
  },
  {
    id: "4",
    caseNumber: "CASE-2025-004",
    caseName: "Drug Trafficking Operation",
    description: "Interstate drug trafficking network. Requires coordinated evidence gathering.",
    district: "South District",
    deadline: "2025-12-31",
    status: "active",
    assignedStations: ["South District Central Station"],
    createdAt: "2025-12-12",
  },
  {
    id: "5",
    caseNumber: "CASE-2025-005",
    caseName: "Corporate Embezzlement Investigation",
    description: "Financial fraud at major corporation. Need forensic accounting evidence.",
    district: "Central District",
    deadline: "2025-12-27",
    status: "active",
    assignedStations: ["Central District Central Station"],
    referenceImages: ["/corporate-office-investigation.jpg"],
    createdAt: "2025-12-15", // Recent case for notification
  },
]

// Mock Officers Data
export const mockOfficers: Officer[] = [
  {
    id: "1",
    name: "Officer John Smith",
    email: "john.smith@police.gov",
    district: "Central District",
    policeStation: "Central District Central Station",
    points: 145,
    rank: 1,
    districtRank: 1,
    penaltyCount: 0,
    solvedCases: 8,
    activeCases: 3,
    penalties: [],
  },
  {
    id: "2",
    name: "Officer Sarah Johnson",
    email: "sarah.j@police.gov",
    district: "Central District",
    policeStation: "Central District Central Station",
    points: 132,
    rank: 2,
    districtRank: 2,
    penaltyCount: 0,
    solvedCases: 7,
    activeCases: 2,
    penalties: [],
  },
  {
    id: "3",
    name: "Officer Mike Davis",
    email: "mike.d@police.gov",
    district: "Central District",
    policeStation: "Central District Central Station",
    points: 98, // Reduced due to penalty
    rank: 3,
    districtRank: 3,
    penaltyCount: 1,
    solvedCases: 6,
    activeCases: 2,
    penalties: [
      {
        id: "p1",
        reason: "Attempted credit theft - submitted duplicate evidence",
        pointsDeducted: 20,
        date: "2025-12-05",
        caseNumber: "CASE-2025-003",
        verdict: "credit-theft",
      },
    ],
  },
  {
    id: "4",
    name: "Officer Emily Brown",
    email: "emily.b@police.gov",
    district: "North District",
    policeStation: "North District Central Station",
    points: 156,
    rank: 1,
    districtRank: 1,
    penaltyCount: 0,
    solvedCases: 9,
    activeCases: 4,
    penalties: [],
  },
  {
    id: "5",
    name: "Officer Robert Lee",
    email: "robert.l@police.gov",
    district: "Central District",
    policeStation: "Central District Central Station",
    points: 110,
    rank: 4,
    districtRank: 4,
    penaltyCount: 0,
    solvedCases: 5,
    activeCases: 2,
    penalties: [],
  },
]

// Mock Submissions Data
export const mockSubmissions: Submission[] = [
  {
    id: "1",
    caseId: "1",
    caseNumber: "CASE-2025-001",
    officerId: "1",
    officerName: "Officer John Smith",
    leaderName: "Officer John Smith",
    supporters: ["Officer Sarah Johnson"],
    description:
      "Collected CCTV footage from bank and surrounding areas. Found clear images of suspects exiting through back door. Interviewed 3 witnesses who confirmed timeline. Evidence includes 45 minutes of high-quality video showing suspects' faces, getaway vehicle license plate, and coordinated movement patterns.",
    photos: ["/bank-robbery-cctv-footage-1.jpg"],
    videos: ["evidence_video_1.mp4"],
    timestamp: "2025-12-11T08:30:00",
    policeStation: "Central District Central Station",
    district: "Central District",
    systemScore: 1,
    depthScore: 8,
    accuracyScore: 9,
    practicalScore: 8,
    status: "evaluated",
    inquiryVerdict: "genuine",
  },
  {
    id: "2",
    caseId: "1",
    caseNumber: "CASE-2025-001",
    officerId: "3",
    officerName: "Officer Mike Davis",
    leaderName: "Officer Mike Davis",
    supporters: [],
    description:
      "Found CCTV footage from nearby area showing suspects. Got some witness statements about the incident.",
    photos: ["/bank-robbery-cctv-footage-2.jpg"],
    videos: ["evidence_video_similar.mp4"],
    timestamp: "2025-12-11T14:20:00", // 6 hours later
    policeStation: "Central District Central Station",
    district: "Central District",
    systemScore: 1,
    status: "flagged",
    flagReason: "Suspicious similarity to earlier submission - potential credit theft",
    inquiryVerdict: "suspicious",
  },
  {
    id: "3",
    caseId: "1",
    caseNumber: "CASE-2025-001",
    officerId: "5",
    officerName: "Officer Robert Lee",
    leaderName: "Officer Robert Lee",
    supporters: ["Officer Mike Davis"],
    description: "Collected video evidence from bank security cameras. Multiple angles showing suspects.",
    photos: ["/bank-robbery-cctv-footage-3.jpg"],
    videos: ["evidence_video_copy.mp4"],
    timestamp: "2025-12-11T16:45:00", // Even later
    policeStation: "Central District Central Station",
    district: "Central District",
    systemScore: 1,
    status: "pending",
  },
  {
    id: "4",
    caseId: "2",
    caseNumber: "CASE-2025-002",
    officerId: "4",
    officerName: "Officer Emily Brown",
    leaderName: "Officer Emily Brown",
    supporters: [],
    description:
      "Secured digital forensic evidence from victim computers. Traced IP addresses to fraud operation hub. Collaborated with cyber crime unit to identify patterns across 15 victim accounts. Documentation includes network traffic logs, phishing email samples, and financial transaction records.",
    photos: ["/cyber-fraud-digital-evidence.jpg"],
    videos: [],
    timestamp: "2025-12-12T10:15:00",
    policeStation: "North District Central Station",
    district: "North District",
    systemScore: 1,
    depthScore: 9,
    accuracyScore: 9,
    practicalScore: 9,
    status: "evaluated",
    inquiryVerdict: "genuine",
  },
]

export const districts = ["Central District", "North District", "South District", "East District", "West District"]
