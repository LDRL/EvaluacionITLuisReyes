import { useState, useEffect, createContext, ReactNode, useContext } from "react";
import { clearLocalStorage, persistLocalStorage } from "../utils/localStorage.utility";
import { Vehiculo, VehiculoState, EmptyVehiculoState } from "@/pages/Private/Vehiculo";

import { Client, ClientState, EmptyClientState } from "@/pages/Private/Client";
import { Conductor, ConductorState, EmptyConductorState } from "@/pages/Private/Conductor";

import { EmptyUserState, User, UserState } from "@/pages/Private/User";

import { CotizacionState } from "../models/cotizacion.type";

interface SidebarInfo{
    state: boolean
}

const EmptySidebarState: SidebarInfo = {
    state: false
}

interface ProductCard {
    id: number;
    name: string;
    price: number;
    stock: number;
    photo_url: string;
    amount: number;
    subtotal: number;
}

export const sidebarKey = 'sidebar'

interface ContextProps {
    sidebarState: SidebarInfo;
    createSidebar: (state: SidebarInfo) => void;
    updateSidebar: (state: SidebarInfo) => void;
    resetSidebar: () => void;
    
    vehiculoState: VehiculoState;
    editVehiculo: (vehiculo: Vehiculo | null) => void;
    clearVehiculo: () => void;
    setSearchVehiculo: (search: string) => void;

    // shoping card
    count: number;
    cartProducts: ProductCard[];
    setCartProducts: React.Dispatch<React.SetStateAction<ProductCard[]>>;

    total: number;
    setTotal: React.Dispatch<React.SetStateAction<number>>;

    

    // Client
    clientState: ClientState;
    editClient: (client: Client | null) => void;
    clearClient: () => void;
    setSearchClient: (search: string) => void;

    // Conductor
    conductorState: ConductorState;
    editConductor: (conductor: Conductor | null) => void;
    clearConductor: () => void;
    setSearchConductor: (search: string) => void;

    // User
    userState: UserState;
    editUser: (client: User | null) => void;
    clearUser: () => void;
    setSearchUser: (search: string) => void;

    //Cotizacion

    cotizacion: CotizacionState | null;
    setCotizacion: React.Dispatch<React.SetStateAction<CotizacionState | null>>;
    clearCotizacion: () => void;
}



const ProductContext = createContext<ContextProps | undefined>(undefined);

interface ProviderProps {
    children: ReactNode;
}

const ProductProvider = ({children}: ProviderProps) => {
    const [sidebarState, setSidebarState] = useState<SidebarInfo>(()=>{
        const saveState = localStorage.getItem(sidebarKey);
        return saveState ? JSON.parse(saveState): EmptySidebarState;
    });


    const [vehiculoState, setVehiculoState] = useState<VehiculoState>(EmptyVehiculoState);
    const [clientState, setClientState] = useState<ClientState>(EmptyClientState);
    const [conductorState, setConductorState] = useState<ConductorState>(EmptyConductorState);
    const [userState, setUserState] = useState<UserState>(EmptyUserState);

    const [count, setCount] = useState(0);
    const [total, setTotal] = useState<number>(0);


    const calculateTotal = (updatedRows: ProductCard[]) => {
        const newTotal = updatedRows.reduce((acc, row) => acc + (row.subtotal ?? 0), 0);
        setTotal(newTotal);
    };

 

    const [cartProducts, setCartProducts] = useState<ProductCard[]>(()=>{
        const saveState = localStorage.getItem('cartProducts');
        const newSaveState = saveState ? JSON.parse(saveState): [];
        calculateTotal(newSaveState)
        return newSaveState;
    });
    

    useEffect(() => {
        persistLocalStorage<SidebarInfo>(sidebarKey, sidebarState);
    },[sidebarState])


    // useEffect(() => {
    //     setCount(cartProducts.length); // Actualiza el contador cuando cambian los productos en el carrito
    // }, [cartProducts]);

    useEffect(() => {
        setCount(cartProducts.length);
        calculateTotal(cartProducts);
        localStorage.setItem('cartProducts', JSON.stringify(cartProducts));
    }, [cartProducts]);

    const createSidebar = (sidebarInfo: SidebarInfo)=>{
        setSidebarState(sidebarInfo);  
    }

    const updateSidebar = (sidebarInfo: SidebarInfo)=>{
        setSidebarState((prevState) => ({...prevState, ...sidebarInfo}))
    }

    const resetSidebar = () => {
        clearLocalStorage(sidebarKey);
        setSidebarState(EmptySidebarState);
    }


    

    const editVehiculo = (vehiculo: Vehiculo | null) => {
        setVehiculoState(prevState => ({
            ...prevState,
            currentVehiculo: vehiculo,
        }));
    };
    
    const clearVehiculo = () => {
        setVehiculoState(prevState => ({
            ...prevState,
            currentVehiculo: null,
        }));
    };
    
    const setSearchVehiculo = (search: string) => {
        setVehiculoState(prevState => ({
            ...prevState,
            search,
        }));
    };

    
    const editClient = (client: Client | null) => {
        setClientState(prevState => ({
            ...prevState,
            currentClient: client,
        }));
    };
    
    const clearClient = () => {
        setClientState(prevState => ({
            ...prevState,
            currentClient: null,
        }));
    };
    
    const setSearchClient = (search: string) => {
        setClientState(prevState => ({
            ...prevState,
            search,
        }));
    };


    const editConductor = (conductor: Conductor | null) => {
        setConductorState(prevState => ({
            ...prevState,
            currentConductor: conductor,
        }));
    };
    
    const clearConductor = () => {
        setConductorState(prevState => ({
            ...prevState,
            currentConductor: null,
        }));
    };
    
    const setSearchConductor = (search: string) => {
        setConductorState(prevState => ({
            ...prevState,
            search,
        }));
    };


    const editUser = (user: User | null) => {
        setUserState(prevState => ({
            ...prevState,
            currentUser: user,
        }));
    };
    
    const clearUser = () => {
        setUserState(prevState => ({
            ...prevState,
            setUserState: null,
        }));
    };
    
    const setSearchUser = (search: string) => {
        setUserState(prevState => ({
            ...prevState,
            search,
        }));
    };

    const [cotizacion, setCotizacion] = useState<CotizacionState | null>(null);
    const clearCotizacion = () => setCotizacion(null);

    return (
        <ProductContext.Provider value={{ sidebarState, createSidebar, updateSidebar, resetSidebar,
            vehiculoState,editVehiculo,clearVehiculo,setSearchVehiculo,
            count, cartProducts, setCartProducts,
            total, 
            setTotal, 
            clientState, editClient,clearClient,setSearchClient,
            conductorState, editConductor,clearConductor,setSearchConductor,
            userState, editUser,clearUser,setSearchUser,
            cotizacion,setCotizacion,clearCotizacion
        }}>
            {children}
        </ProductContext.Provider>
    );
}

export { ProductProvider };
export default ProductContext;


export const useProductContext = (): ContextProps => {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error("ha ocurrido un error");
    }
    return context;
};