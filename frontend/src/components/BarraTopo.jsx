import Avatar from './Avatar'
import Logo from './Logo'

export default function BarraTopo({ nome }) {
    return (
        <header className="casca__topo">
            <Logo />
            {nome && (
                <div className="casca__usuario">
                    <span>{nome}</span>
                    <Avatar nome={nome} />
                </div>
            )}
        </header>
    )
}
