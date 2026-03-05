import "../styles/topbar.css";

export default function Topbar() {

    const user = JSON.parse(localStorage.getItem("user"));
    const username = user?.name;

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/";
    };

    return (
        <div className="topbar">
            <h3>Área do Cliente</h3>

            <div className="user">
                <div>
                    {username}
                </div>

                <div>
                    <button onClick={handleLogout} className="bnt-logout">
                        Sair
                    </button>
                </div>
            </div>
        </div>
    );
}