import { createClient } from '@supabase/supabase-js';

// Fallback to empty strings if environment variables are not set
// In production, these should be set via environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);

// Types
export interface Project {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
  category: string;
  year: string;
  details?: string[];
  challenges?: string;
  solution?: string;
  created_at?: string;
}

export interface JobPosition {
  id: string;
  title: string;
  location: string;
  type: string;
  description: string;
  responsibilities?: string[];
  requirements?: string[];
  benefits?: string[];
  salary?: string;
  start_date?: string;
  created_at?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  image: string;
  bio?: string;
  created_at?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  details: string[];
  created_at?: string;
}

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  created_at?: string;
}

// API Functions
export const getProjects = async (): Promise<Project[]> => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching projects:', error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Error fetching projects:', err);
    return [];
  }
};

export const submitContactForm = async (submission: ContactSubmission): Promise<{ success: boolean; error?: any }> => {
  try {
    const { error } = await supabase
      .from('contact_submissions')
      .insert([submission]);

    if (error) {
      console.error('Error submitting contact form:', error);
      return { success: false, error };
    }

    return { success: true };
  } catch (err) {
    console.error('Error submitting contact form:', err);
    return { success: false, error: err };
  }
};

export const getContactSubmissions = async (): Promise<ContactSubmission[]> => {
  try {
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching contact submissions:', error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Error fetching contact submissions:', err);
    return [];
  }
};

export const deleteContactSubmission = async (id: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('contact_submissions')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting contact submission:', error);
      return false;
    }

    return true;
  } catch (err) {
    console.error('Error deleting contact submission:', err);
    return false;
  }
};

export const getProjectById = async (id: string): Promise<Project | null> => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching project:', error);
      return null;
    }

    return data || null;
  } catch (err) {
    console.error('Error fetching project:', err);
    return null;
  }
};

export const getJobPositions = async (): Promise<JobPosition[]> => {
  try {
    const { data, error } = await supabase
      .from('job_positions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching job positions:', error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Error fetching job positions:', err);
    return [];
  }
};

export const getJobPositionById = async (id: string): Promise<JobPosition | null> => {
  try {
    const { data, error } = await supabase
      .from('job_positions')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching job position:', error);
      return null;
    }

    return data || null;
  } catch (err) {
    console.error('Error fetching job position:', err);
    return null;
  }
};

export const getTeamMembers = async (): Promise<TeamMember[]> => {
  try {
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching team members:', error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Error fetching team members:', err);
    return [];
  }
};

export const getServices = async (): Promise<Service[]> => {
  try {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching services:', error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Error fetching services:', err);
    return [];
  }
};
