import { supabase } from "./supabaseClient"

export const signNewUserWithEmail = async (email, password) => {
    const { data, error } = await supabase.auth.signUp({email, password});

    if (error) {
        console.error("Error: ", error.message)
        return
    }

    return data
}

export const getUser = async () => {
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error) {
        console.error("Error: ", error.message)
        return
    }

    return user
}

export const signInWithEmail = async (email, password) => {
    const { data: { user }, error } = await supabase.auth.signInWithPassword({email, password});

    if (error) {
        console.error(error)
        return
    }

    return user
}

// export const signOut = async () => {
//     const { error } = await supabase.auth.signOut();
// }