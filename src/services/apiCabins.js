import supabase from "./supabase";

export async function getCabins() {
  const { data, error } = await supabase.from("cabins").select("*");

  if (error) {
    console.error(error);
    throw new Error("Cabins could not be loaded");
  }

  return data;
}

export async function createEditCabin(newCabin, id) {
  console.log("newCabin:", newCabin);
  console.log("id:", id);
  console.log("typeof id:", typeof id);

  const hasImagePath =
    typeof newCabin.image === "string" && newCabin.image.startsWith(import.meta.env.VITE_SUPABASE_URL);

  let imagePath = newCabin.image;
  let imageName;

  if (!hasImagePath && newCabin.image instanceof File) {
    imageName = `${Math.random()}-${newCabin.image.name}`.replace("/", "");

    const { error: storageError } = await supabase.storage.from("cabin-images").upload(imageName, newCabin.image);

    if (storageError) throw new Error("Cabin image could not be uploaded");

    imagePath = `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/cabin-images/${imageName}`;
  }

  const cabinData = { ...newCabin, image: imagePath };

  let query = supabase.from("cabins");

  // CREATE
  if (!id) {
    query = query.insert([cabinData]);
  }

  // EDIT
  if (id) {
    query = query.update(cabinData).eq("id", id);
  }

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be saved");
  }

  return data;
}

export async function deleteCabin(id) {
  const { error } = await supabase.from("cabins").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be deleted");
  }

  return null;
}
