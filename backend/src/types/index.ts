export enum UserRole {
  PRINCIPAL = 'PRINCIPAL',
  HOD = 'HOD',
  FACULTY = 'FACULTY',
  LAB_ASSISTANT = 'LAB_ASSISTANT',
}

export enum EquipmentStatus {
  WORKING = 'WORKING',
  NOT_WORKING = 'NOT_WORKING',
  REPAIRABLE = 'REPAIRABLE',
  TO_BE_SCRAPPED = 'TO_BE_SCRAPPED',
}

export enum VerificationStatus {
  VERIFIED = 'VERIFIED',
  PENDING = 'PENDING',
  MISSING = 'MISSING',
  DAMAGED = 'DAMAGED',
}

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  phone?: string;
  department_id?: string;
  avatar?: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  created_at?: Date;
}

export interface Lab {
  id: string;
  name: string;
  lab_code: string;
  block: string;
  hall_no: string;
  floor?: string;
  capacity?: number;
  department_id: string;
  in_charge_id: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface Equipment {
  id: string;
  qr_code: string;
  name: string;
  make: string;
  serial_no: string;
  model_no?: string;
  purchase_date: Date;
  cost: number;
  funding_source: string;
  stock_page_no: string;
  stock_serial_no: string;
  block: string;
  hall_no: string;
  physical_presence: boolean;
  working_status: EquipmentStatus;
  remarks?: string;
  lab_id: string;
  faculty_in_charge_id: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface Verification {
  id: string;
  equipment_id: string;
  verified_by_id: string;
  status: VerificationStatus;
  physical_presence: boolean;
  working_status: EquipmentStatus;
  remarks?: string;
  latitude?: number;
  longitude?: number;
  verified_at: Date;
}
