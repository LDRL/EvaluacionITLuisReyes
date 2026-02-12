import { ApiClient, Client} from "../models";

export const ClientAdapter = (client: ApiClient): Client => {
    return{
        id: client.id,
        name: client.nombre,
        lastName: client.apellido,
        phone: client.telefono,
        email: client.email,
    }
}

export function ClientListAdapter(apiClientList: ApiClient[]): Client[] {
    return apiClientList.map(ClientAdapter);
}
