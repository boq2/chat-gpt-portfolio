import { createClient } from '@supabase/supabase-js'

// These will be your Supabase project credentials
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY

// Check if Supabase is configured
const isSupabaseConfigured = supabaseUrl && supabaseKey && 
  supabaseUrl !== 'your_supabase_project_url_here' && 
  supabaseKey !== 'your_supabase_anon_key_here'

export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseKey) : null

// Database functions for GPT profiles
export const gptProfilesAPI = {
  // Get all GPT profiles
  async getAll() {
    if (!isSupabaseConfigured) {
      console.log('Supabase not configured, returning empty array')
      return []
    }
    
    try {
      const { data, error } = await supabase
        .from('gpt_profiles')
        .select('*')
        .order('created_at', { ascending: true })
      
      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching GPT profiles:', error)
      return []
    }
  },

  // Add new GPT profile
  async add(profile) {
    if (!isSupabaseConfigured) {
      console.log('Supabase not configured, cannot add profile')
      // Return a mock profile with a temporary ID for local state
      return { ...profile, id: Date.now() }
    }
    
    try {
      const { data, error } = await supabase
        .from('gpt_profiles')
        .insert([{
          name: profile.name,
          photo: profile.photo,
          description: profile.description,
          specialties: profile.specialties
        }])
        .select()
      
      if (error) throw error
      return data[0]
    } catch (error) {
      console.error('Error adding GPT profile:', error)
      throw error
    }
  },

  // Update GPT profile
  async update(id, profile) {
    if (!isSupabaseConfigured) {
      console.log('Supabase not configured, cannot update profile')
      return { ...profile, id }
    }
    
    try {
      const { data, error } = await supabase
        .from('gpt_profiles')
        .update({
          name: profile.name,
          photo: profile.photo,
          description: profile.description,
          specialties: profile.specialties
        })
        .eq('id', id)
        .select()
      
      if (error) throw error
      return data[0]
    } catch (error) {
      console.error('Error updating GPT profile:', error)
      throw error
    }
  },

  // Delete GPT profile
  async delete(id) {
    if (!isSupabaseConfigured) {
      console.log('Supabase not configured, cannot delete profile')
      return true
    }
    
    try {
      const { error } = await supabase
        .from('gpt_profiles')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      return true
    } catch (error) {
      console.error('Error deleting GPT profile:', error)
      throw error
    }
  }
}

// Database functions for library images
export const libraryImagesAPI = {
  // Get all library images
  async getAll() {
    if (!isSupabaseConfigured) {
      console.log('Supabase not configured, returning empty array')
      return []
    }
    
    try {
      const { data, error } = await supabase
        .from('library_images')
        .select('*')
        .order('created_at', { ascending: true })
      
      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching library images:', error)
      return []
    }
  },

  // Add new library image
  async add(image) {
    if (!isSupabaseConfigured) {
      console.log('Supabase not configured, cannot add image')
      return { ...image, id: Date.now() }
    }
    
    try {
      const { data, error } = await supabase
        .from('library_images')
        .insert([{
          src: image.src,
          alt: image.alt
        }])
        .select()
      
      if (error) throw error
      return data[0]
    } catch (error) {
      console.error('Error adding library image:', error)
      throw error
    }
  },

  // Delete library image
  async delete(id) {
    if (!isSupabaseConfigured) {
      console.log('Supabase not configured, cannot delete image')
      return true
    }
    
    try {
      const { error } = await supabase
        .from('library_images')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      return true
    } catch (error) {
      console.error('Error deleting library image:', error)
      throw error
    }
  }
}
