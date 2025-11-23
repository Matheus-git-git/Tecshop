import { supabase } from "./supabaseClient";

export async function getAllProdutos() {
  const { data, error } = await supabase
    .from("produtos")
    .select("*")
    .order("id", { ascending: false });

  if (error) throw error;
  return data;
}

export async function addProduto(produto: any) {
  const { error } = await supabase.from("produtos").insert(produto);
  if (error) throw error;
}

export async function updateProduto(id: number, produto: any) {
  const { error } = await supabase
    .from("produtos")
    .update(produto)
    .eq("id", id);

  if (error) throw error;
}

export async function deleteProduto(id: number) {
  const { error } = await supabase
    .from("produtos")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
