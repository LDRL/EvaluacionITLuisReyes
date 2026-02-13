import HomeIcon from '@mui/icons-material/Home';
import ProductionQuantityLimitsIcon from '@mui/icons-material/ProductionQuantityLimits';
import CategoryIcon from '@mui/icons-material/Category';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import PersonIcon from '@mui/icons-material/Person';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

export const DesplegableUser = [
  {
    text: "Mi perfil",
    icono: "",
    tipo: "miperfil",
  },
  {
    text: "Configuracion",
    icono: "",
    tipo: "configuracion",
  },
  {
    text: "Cerrar sesión",
    icono: "",
    tipo: "cerrarsesion",
  },
];



//data SIDEBAR
export const LinksArray = [
  {
    label: "Home",
    icon: <HomeIcon />,
    to: "/private/dashboard",
    path: "/private/dashboard",
    role: [1,2,3]
  },
 
  {
    label: "Conductores",
    icon: <CategoryIcon />,
    to: "/private/conductor",
    path: "/private/conductor",
    role: [1,2]
  },
  {
    label: "Vehiculos",
    icon: <ProductionQuantityLimitsIcon />,
    to: "/private/vehiculo",
    path: "/private/vehiculo",
    role: [1,2]
  },

  {
    label: "Clientes",
    icon: <ManageAccountsIcon />,
    to: "/private/client",
    path: "/private/client",
    role: [1,2]
  },
  {
    label: "Cotizaciones",
    icon: <ShoppingBagIcon />,
    to: "/private/cotizacion",
    path: "/private/cotizacion",
    role: [1,2]
  },

  {
    label: "Usuarios",
    icon: <PersonIcon />,
    to: "/private/user",
    path: "/private/user",
    role: [1,2]
  },


 
];
export const SecondarylinksArray = [
  {
    label: "Configuración",
    icon: "",
    to: "/configurar",
    role: [1,2,3]
  },

];
