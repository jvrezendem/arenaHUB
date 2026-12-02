import Avatar from './Avatar'
import Logo from './Logo'
import MenuPrincipal from './MenuPrincipal'
import { LogoutIcon } from './icons'

export default function BarraLateral({ nome, onSair }) {
    return (
        <aside className="casca__lateral">
            <div className="casca__marca">
                <Logo />
            </div>

            <MenuPrincipal />

            <div className="casca__gestor">
                {nome && <Avatar nome={nome} />}
                <div className="casca__identificacao">
                    <strong>{nome}</strong>
                    <span>Gestor da arena</span>
                </div>
                <button type="button" className="casca__sair" aria-label="Sair" title="Sair" onClick={onSair}>
                    <LogoutIcon />
                </button>
            </div>
        </aside>
    )
}
