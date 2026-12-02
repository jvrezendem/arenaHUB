import { NavLink, useLocation } from 'react-router-dom'
import { precargarDisponibilidade } from '../api/client'
import { carregarQuadras } from '../pages/Quadras/carregarQuadras'
import { obterDataQuadrasSalva } from '../utils/estadoQuadras'
import { CalendarIcon, CourtIcon, CreditIcon, HomeIcon, ManageCourtIcon } from './icons'

const ITENS = [
    { destino: '/', rotulo: 'Início', tom: 'inicio', Icone: HomeIcon },
    { destino: '/quadras', rotulo: 'Quadras', tom: 'quadras', Icone: CourtIcon, end: true },
    { destino: '/quadras/gerenciar', rotulo: 'Gerenciar quadras', tom: 'gerenciar-quadras', Icone: ManageCourtIcon, end: true },
    { destino: '/reservas', rotulo: 'Reservas', tom: 'reservas', Icone: CalendarIcon },
    { destino: '/creditos', rotulo: 'Créditos', tom: 'creditos', Icone: CreditIcon },
]

export default function MenuPrincipal() {
    const { search } = useLocation()

    function anteciparAberturaQuadras() {
        carregarQuadras().catch(() => undefined)
        const data = new URLSearchParams(search).get('data') || obterDataQuadrasSalva() || undefined
        precargarDisponibilidade(data)
    }

    return (
        <nav className="menu" aria-label="Menu principal">
            <ul className="menu__lista">
                {ITENS.map(({ destino, rotulo, tom, Icone, end }) => (
                    <li key={destino}>
                        <NavLink
                            to={destino}
                            end={end || destino === '/'}
                            onPointerEnter={destino === '/quadras' ? anteciparAberturaQuadras : undefined}
                            onFocus={destino === '/quadras' ? anteciparAberturaQuadras : undefined}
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
