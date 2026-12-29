import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY, isSupabaseConfigured } from "./config.js";
export const supabaseReady = isSupabaseConfigured;
export const supabase = supabaseReady ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
export async function getSession(){ if(!supabase) return null; const {data,error}=await supabase.auth.getSession(); if(error) throw error; return data.session; }
export async function signIn(email,password){ if(!supabase) throw new Error("Supabase belum dikonfigurasi."); return supabase.auth.signInWithPassword({email,password}); }
export async function signUp(email,password){ if(!supabase) throw new Error("Supabase belum dikonfigurasi."); return supabase.auth.signUp({email,password}); }
export async function signInGoogle(){ if(!supabase) throw new Error("Supabase belum dikonfigurasi."); return supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname}}); }
export async function signOut(){ if(supabase) return supabase.auth.signOut(); }
