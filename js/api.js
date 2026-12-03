import { API_URL } from "./config";
export async function getMembers() {
    try {
        const res = await fetch(`${API_URL}/members`)
        if(!res.ok) throw new error(`No se pudo obtener lista de miembros (error ${res.status})`)
            return res.json;
    } catch (error) {
        console.error("Error en GET:", error);
        return [];
    }
    
}
export async function create(member) {
    try {
        const res = await fetch(`${API_URL}/members`,{
            method: 'POST',
            headers: { 'content-type': 'application/json'},
            body: JSON.stringify(member)
        })
        if(!res.ok)throw new error(`No se pudo crear el miembro (error ${res.status})`)
            return res.json;
    } catch (error) {
        console.error("Error en POST:", error);
        return [];
    }
    
}
export async function create(id) {
    try {
        const res = await fetch(`${API_URL}/members/${id}`,{
            method: 'DELETE',
        })
        if(!res.ok)throw new error(`No se pudo eliminar el miembro el miembro (error ${res.status})`)
    } catch (error) {
        console.error("Error en DELETE:", error);
        return [];
    }
    
}