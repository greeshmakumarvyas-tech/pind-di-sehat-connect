export interface PatientCase {
  id: string;
  patientName: string;
  symptoms: string;
  severity: "Low" | "Medium" | "High";
  dateReported: string;
  age: number;
  location: string;
}

export interface Medicine {
  id: string;
  name: string;
  description: string;
  stock: number;
  location: string;
  price: number;
  manufacturer: string;
}

export const mockPatientCases: PatientCase[] = [
  {
    id: "1",
    patientName: "Rajpal Singh",
    symptoms: "Fever, headache, body ache for 3 days",
    severity: "Medium",
    dateReported: "2024-01-15",
    age: 45,
    location: "Jalandhar"
  },
  {
    id: "2",
    patientName: "Simran Kaur",
    symptoms: "Severe chest pain, difficulty breathing",
    severity: "High",
    dateReported: "2024-01-15",
    age: 62,
    location: "Amritsar"
  },
  {
    id: "3",
    patientName: "Harbhajan Singh",
    symptoms: "Mild cough, slight fever",
    severity: "Low",
    dateReported: "2024-01-14",
    age: 34,
    location: "Ludhiana"
  },
  {
    id: "4",
    patientName: "Gurpreet Kaur",
    symptoms: "Stomach pain, nausea, vomiting",
    severity: "Medium",
    dateReported: "2024-01-14",
    age: 28,
    location: "Patiala"
  },
  {
    id: "5",
    patientName: "Kuldeep Singh",
    symptoms: "Severe migraine, dizziness, vision problems",
    severity: "High",
    dateReported: "2024-01-13",
    age: 55,
    location: "Bathinda"
  },
  {
    id: "6",
    patientName: "Manpreet Singh",
    symptoms: "Joint pain, mild swelling in hands",
    severity: "Low",
    dateReported: "2024-01-13",
    age: 67,
    location: "Mohali"
  }
];

export const mockMedicines: Medicine[] = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    description: "Pain reliever and fever reducer",
    stock: 150,
    location: "City Hospital Pharmacy, Jalandhar",
    price: 25,
    manufacturer: "Sun Pharma"
  },
  {
    id: "2",
    name: "Amoxicillin 250mg",
    description: "Antibiotic for bacterial infections",
    stock: 75,
    location: "Rural Health Center, Amritsar",
    price: 85,
    manufacturer: "Cipla"
  },
  {
    id: "3",
    name: "Ibuprofen 400mg",
    description: "Anti-inflammatory pain reliever",
    stock: 200,
    location: "Government Hospital, Ludhiana",
    price: 35,
    manufacturer: "Dr. Reddy's"
  },
  {
    id: "4",
    name: "Cetirizine 10mg",
    description: "Antihistamine for allergies",
    stock: 120,
    location: "Community Clinic, Patiala",
    price: 40,
    manufacturer: "Ranbaxy"
  },
  {
    id: "5",
    name: "Omeprazole 20mg",
    description: "Proton pump inhibitor for acidity",
    stock: 90,
    location: "District Hospital, Bathinda",
    price: 55,
    manufacturer: "Lupin"
  },
  {
    id: "6",
    name: "Metformin 500mg",
    description: "Diabetes medication",
    stock: 180,
    location: "Primary Health Center, Mohali",
    price: 45,
    manufacturer: "Torrent"
  },
  {
    id: "7",
    name: "Aspirin 75mg",
    description: "Blood thinner and pain reliever",
    stock: 250,
    location: "City Hospital Pharmacy, Jalandhar",
    price: 15,
    manufacturer: "Bayer"
  },
  {
    id: "8",
    name: "Atorvastatin 10mg",
    description: "Cholesterol-lowering medication",
    stock: 60,
    location: "Rural Health Center, Amritsar",
    price: 95,
    manufacturer: "Pfizer"
  }
];

export const mockAIResponses = [
  "Based on your symptoms, it sounds like you might have a common viral infection. I recommend plenty of rest, staying hydrated, and monitoring your temperature. If symptoms worsen or persist beyond 5 days, please consult with a doctor.",
  "Your symptoms could indicate several conditions. For immediate relief, try warm salt water gargles and over-the-counter pain relievers. However, I strongly recommend consulting with one of our doctors for a proper diagnosis.",
  "Thank you for sharing your symptoms. It's important to stay calm. Based on what you've described, this could be stress-related or something more serious. I recommend speaking with a healthcare professional as soon as possible.",
  "These symptoms warrant immediate medical attention. Please consider visiting the nearest healthcare facility or consulting with one of our doctors through the platform right away.",
  "It sounds like you're experiencing some discomfort. While these symptoms can have various causes, proper rest and hydration are always beneficial. Our doctors can provide more specific guidance based on your medical history."
];