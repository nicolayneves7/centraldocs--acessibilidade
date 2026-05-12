import { Search, Bell } from "lucide-react";

function Header() {
    return (
        <header className="header">

            <div className="search-box">

                <Search size={18} />

                <input
                    type="text"
                    placeholder="Pesquisar..."
                />

            </div>

            <div className="header-actions">

                <button className="notification">
                    <Bell size={18} />
                </button>

                <button className="profile-btn">
                    Perfil
                </button>

            </div>

        </header>
    );
}

export default Header;