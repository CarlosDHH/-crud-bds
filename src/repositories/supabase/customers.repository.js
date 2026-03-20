import { getSupabaseConnection } from '../../database/supabase.connection';

export default class SupabaseCustomersRepository {
  async findAll() {
    const supabase = getSupabaseConnection();
    const { data, error } = await supabase.from('customers').select('*');
    if (error) throw error;
    return data;
  }

  async findById(id) {
    const supabase = getSupabaseConnection();
    const { data, error } = await supabase.from('customers').select('*').eq('id', id).single();
    if (error) throw error;
    return data;
  }

  async create(data) {
    const supabase = getSupabaseConnection();
    const { data: insertedData, error } = await supabase.from('customers').insert([data]).select();
    if (error) throw error;
    return insertedData[0];
  }

  async update(id, data) {
    const supabase = getSupabaseConnection();
    const { data: updatedData, error } = await supabase.from('customers').update(data).eq('id', id).select();
    if (error) throw error;
    return updatedData[0];
  }

  async delete(id) {
    const supabase = getSupabaseConnection();
    const { error } = await supabase.from('customers').delete().eq('id', id);
    if (error) throw error;
    return true;
  }
}
