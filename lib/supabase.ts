import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Cita = {
  id?: string;
  nombre: string;
  telefono: string;
  email?: string;
  servicio: string;
  fecha: string;
  hora: string;
  notas?: string;
  estado?: string;
  created_at?: string;
};
