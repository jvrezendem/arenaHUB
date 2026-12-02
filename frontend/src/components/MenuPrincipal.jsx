import { NavLink } from 'react-router-dom'
import { CalendarIcon, CourtIcon, CreditIcon, HomeIcon, ManageCourtIcon } from './icons'

const ITENS = [
    { destino: '/', rotulo: 'Início', tom: 'inicio', Icone: HomeIcon },
    { destino: '/quadras', rotulo: 'Quadras', tom: 'quadras', Icone: CourtIcon, end: true },
    { destino: '/quadras/gerenciar', rotulo: 'Gerenciar quadras', tom: 'gerenciar-quadras', Icone: ManageCourtIcon, end: true },
    { destino: '/reservas', rotulo: 'Reservas', tom: 'reservas', Icone: CalendarIcon },
    { destino: '/creditos', rotulo: 'Créditos', tom: 'creditos', Icone: CreditIcon },
]

export default function MenuPrincipal() {
    return (
        <nav className="menu" aria-label="Menu principal">
            <ul className="menu__lista">
                {ITENS.map(({ destino, rotulo, tom, Icone, end }) => (
                    <li key={destino}>
                        <NavLink
                            to={destino}
                            end={end || destino === '/'}
                            className={({ isActive }) =>
                                `menu__item menu__item--${tom}${isActive ? ' menu__item--ativo' : ''}`
                            }
                        >
                            <span className="menu__icone">
                                <Icone />
                            </span>
                            {rotulo}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
