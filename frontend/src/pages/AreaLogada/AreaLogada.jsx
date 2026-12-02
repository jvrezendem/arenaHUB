import { Outlet, useLocation } from 'react-router-dom'
import { endpoints } from '../../api/client'
import BarraLateral from '../../components/BarraLateral'
import BarraTopo from '../../components/BarraTopo'
import { useAuth } from '../../contexts/AuthContext'
import { useApiGet } from '../../hooks/useApiGet'
import { obterPrimeiroNome } from '../../utils/creditos'
import '../../styles/auth.css'
import '../../styles/creditos.css'
import '../../styles/casca.css'

const TELAS_COM_MENU = ['/', '/quadras', '/quadras/gerenciar', '/reservas', '/creditos']

export default function AreaLogada() {
    const { pathname } = useLocation()
    const { logout } = useAuth()
    const { dados: gestor } = useApiGet(endpoints.gestorAtual)
    const nome = gestor ? obterPrimeiroNome(gestor.nome) : ''

    return (
        <div className={TELAS_COM_MENU.includes(pathname) ? 'casca casca--com-menu' : 'casca'}>
            <BarraTopo nome={nome} />
            <BarraLateral nome={nome} onSair={logout} />
            <div className="casca__conteudo">
                <Outlet context={{ nomeGestor: nome }} />
            </div>
        </div>
    )
}
