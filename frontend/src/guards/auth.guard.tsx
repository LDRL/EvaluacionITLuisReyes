
import { Navigate,  } from "react-router-dom";

import { PublicRoutes } from "../utils/routes";

import SideBar from "../components/SideBar/SideBar";
import { useAuth } from "@/hooks/useAuth";


/*export const AuthGuard = () => {

    const { data, isError, isLoading } = useAuth()


    if(isLoading) return 'Cargando...'

    if(isError) {
        console.log(isError, "eror--")
        return  <Navigate replace to = {PublicRoutes.LOGIN} />
    }

   if(data)  {
    return (
    
        <div>
            <SideBar
            user={data}
            />
        </div>
    )}

    return null;
}*/

const user = {
  nombre: "Luis",
  correo_electronico: "luis@mail.com",
  id_usuario: 1,
  id_rol: 1
};



const AuthGuard = ({ children }: { children?: React.ReactNode }) => {
  // Por el momento no verificamos nada, dejamos que pase directamente
  return (
    <div>
      <SideBar user={user} />
      {children}
    </div>
  );
};

export default AuthGuard;