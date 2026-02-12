def calcular_costo(vehiculo, distancia, viaticos, peajes, porcentaje_cliente):
    combustible = distancia * vehiculo.consumo_km
    depreacion = distancia * vehiculo.depreacion_km

    costo_operativo = combustible + depreacion + viaticos + peajes
    recargo = costo_operativo * (porcentaje_cliente / 100)

    costo = costo_operativo + recargo
    return costo