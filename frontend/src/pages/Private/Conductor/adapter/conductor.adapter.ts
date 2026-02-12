import { ApiConductor, Conductor} from "../models";

export const ConductorAdapter = (conductor: ApiConductor): Conductor => {
    return{
        id: conductor.id,
        name: conductor.nombre,
        lastName: conductor.apellido,
        phone:conductor.telefono,
        state: conductor.estado,
        type: conductor.tipo
    }
}

export function ConductorListAdapter(apiConductorList: ApiConductor[]): Conductor[] {
    return apiConductorList.map(ConductorAdapter);
}
