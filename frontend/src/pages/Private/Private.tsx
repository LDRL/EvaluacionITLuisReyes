import { Route } from 'react-router-dom'
import { PrivateRoutes } from '../../utils/routes'
import RoutersWitNotFound from '../../utils/routers-with-not-found.utility'
import { lazy } from 'react'
import { VehiculoCreate } from './Vehiculo'
import { ConductorCreate } from './Conductor'
import { ClientCreate } from './Client'
import { UserCreate } from './User'

import { CotizacionCreate } from './Cotizacion'


const Dashboard = lazy(() => import('./Dashboard/Dashboard'))
const Vehiculo = lazy(() => import('./Vehiculo/Vehiculo'))
const Client = lazy(() => import('../Private/Client/Client'))
const Conductor = lazy(() => import('./Conductor/Conductor'))
const Cotizacion = lazy(() => import('./Cotizacion/Cotizacion'))


const User = lazy(() => import('../Private/User/User'))

function Private() {
  const user = {
  nombre: "Luis",
  correo_electronico: "luis@mail.com",
  id_usuario: 1,
  id_rol: 1
};
  //const { data: user, isLoading: authLoading } = useAuth()
  console.log(user, "--iniicio private")


  let routes = (
    <>
      {user?.id_rol !== 3 && (
        <>
          <Route path={PrivateRoutes.DASHBOARD} element={<Dashboard />} />
          
          <Route path={PrivateRoutes.VEHICULO} element={<Vehiculo />} />
          <Route path={PrivateRoutes.VEHICULO_CREATE} element={<VehiculoCreate />} />
          <Route path={PrivateRoutes.VEHICULO_EDIT} element={<VehiculoCreate />} />
          
          <Route path={PrivateRoutes.CLIENT} element={<Client />} />
          <Route path={PrivateRoutes.CLIENT_CREATE} element={<ClientCreate />} />
          <Route path={PrivateRoutes.CLIENT_EDIT} element={<ClientCreate />} />


          <Route path={PrivateRoutes.CONDUCTOR} element={<Conductor />} />
          <Route path={PrivateRoutes.CONDUCTOR_CREATE} element={<ConductorCreate />} />
          <Route path={PrivateRoutes.CONDUCTOR_EDIT} element={<ConductorCreate />} />

          <Route path={PrivateRoutes.COTIZACION} element={<Cotizacion />} />
          <Route path={PrivateRoutes.COTIZACION_CREATE} element={<CotizacionCreate />} />

          <Route path={PrivateRoutes.USER} element={<User />} />
          <Route path={PrivateRoutes.USER_CREATE} element={<UserCreate />} />
          <Route path={PrivateRoutes.USER_EDIT} element={<UserCreate />} />
        </>
      )}
    </>
  );

  let routes_client = (
    <>
      {user?.id_rol === 3 && (
        <>
          <Route path={PrivateRoutes.DASHBOARD} element={<Dashboard />} />
        </>
      )}
    </>
  )
  return (
    <RoutersWitNotFound>
    {routes} 
    {routes_client}
    </RoutersWitNotFound>
    
  )
}

export default Private