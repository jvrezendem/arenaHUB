import Dialogo from './Dialogo'
import { InfoIcon } from './icons'

export default function DialogoIndisponivel({ onFechar }) {
    return (
        <Dialogo
            icone={<InfoIcon />}
            titulo="Não disponível nesta versão de teste"
            texto="Esta função faz parte da versão completa do ArenaHub. Volte e continue a tarefa."
            rotulo="Voltar"
            onFechar={onFechar}
        />
    )
}
