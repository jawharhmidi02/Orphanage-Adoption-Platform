export interface Child {
  id: string;
  name: string;
  age: number;
  gender: string;
  needs: string;
  preferences: string;
  status: string;
  photo_url: string;
  created_at: string;
}

export interface Adopter {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  occupation: string;
  income: number;
  has_criminal_record: boolean;
  motivation: string;
  verification_status: string;
  rejection_reason: string;
  created_at: string;
}

export interface AdoptionRequest {
  id: string;
  child: Child;
  child_id: string;
  adopter: Adopter;
  adopter_id: string;
  status: string;
  notes: string;
  created_at: string;
}
