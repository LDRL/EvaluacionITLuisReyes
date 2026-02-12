import { useProductContext } from "@/context";
import { ConductorTable } from "./components";
import { Header } from "./components/Header";

export default function Conductor(){
    const {sidebarState} = useProductContext();
    
    return(
        <div>
            <div>
                <h2>Listado de colaboradores</h2>
                <hr />
            </div>

            <div className="" style={{marginBottom:"10px", marginTop:"10px", marginRight: "20px"}}>
                <Header /> 
            </div>
            
            {/* 94 */}
            <div style={{width:  sidebarState.state ? "86vw" : "94vw"}}>
                <ConductorTable />
            </div>
        </div>

    )
}