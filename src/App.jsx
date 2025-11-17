import { useState } from "react";
import "./App.css";

export default function Checklist() {
    const [items, setItems] = useState([
        "Aplicar atualizações e patches de segurança",
        "Configurar firewall e bloquear portas desnecessárias",
        "Usar antivírus e antimalware atualizados",
        "Gerenciar permissões e privilégios de usuários",
        "Ativar criptografia de disco e backups regulares",
        "Desabilitar serviços e programas desnecessários",
    ]);

    const [checked, setChecked] = useState(Array(items.length).fill(false));

    const toggleItem = (index) => {
        const updated = [...checked];
        updated[index] = !updated[index];
        setChecked(updated);
    };

    const resetChecklist = () => {
        setChecked(Array(items.length).fill(false));
    };

    return (
        <div className="container">
            <h2>Checklist de Segurança do Sistema Operacional</h2>

            {items.map((item, index) => (
                <div className="item" key={index}>
                    <input
                        type="checkbox"
                        checked={checked[index]}
                        onChange={() => toggleItem(index)}
                    />
                    <label className={checked[index] ? "finalizado" : ""}>
                        {item}
                    </label>
                </div>
            ))}

            <button className="btn-reset" onClick={resetChecklist}>
                Resetar Checklist
            </button>
        </div>
    );
}
