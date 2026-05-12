import {
    LayoutDashboard,
    Folder,
    Users,
    Settings
} from "lucide-react";

function Sidebar() {
    return (
        <aside className="sidebar">

            <div>

                <h2>CentralDocs</h2>

                <nav>
                    <ul>

                        <li>
                            <LayoutDashboard size={20} />
                            Dashboard
                        </li>

                        <li>
                            <Folder size={20} />
                            Documentos
                        </li>

                        <li>
                            <Users size={20} />
                            Equipe
                        </li>

                        <li className="active">
                            <Settings size={20} />
                            Configurações
                        </li>

                    </ul>
                </nav>

            </div>

            <div className="sidebar-profile">

                <div className="avatar">
                    N
                </div>

                <div>
                    <strong>Nicolay</strong>
                    <p>Administrador</p>
                </div>

            </div>

        </aside>
    );
}

export default Sidebar;