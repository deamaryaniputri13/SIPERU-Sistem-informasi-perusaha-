export interface Karyawan {
  nip: string;
  nama: string;
  jabatan: string;
  tgl: string;
}

export interface Izin {
  id: string;
  nama: string;
  alasan: string;
  tgl: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export type UserRole = 'admin' | 'user';
