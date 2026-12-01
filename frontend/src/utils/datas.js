function paraData(dataIso) {
    return new Date(`${dataIso}T00:00:00Z`)
}

function formatar(dataIso, opcoes) {
    return paraData(dataIso).toLocaleDateString('pt-BR', { ...opcoes, timeZone: 'UTC' })
}

function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1)
}

export function somarDias(dataIso, dias) {
    const data = paraData(dataIso)
    data.setUTCDate(data.getUTCDate() + dias)

    return data.toISOString().slice(0, 10)
}

export function obterAmanha() {
    return somarDias(new Date().toLocaleDateString('en-CA'), 1)
}

export function descreverDataComPreposicao(dataIso) {
    const data = descreverData(dataIso)
    const preposicao = data.startsWith('sábado') || data.startsWith('domingo') ? 'no' : 'na'

    return `${preposicao} ${data}`
}

export function nomearDia(dataIso, hojeIso) {
    if (dataIso === hojeIso) return 'Hoje'
    if (dataIso === somarDias(hojeIso, 1)) return 'Amanhã'

    return capitalizar(formatar(dataIso, { weekday: 'long' }))
}

export function descreverData(dataIso) {
    const diaDaSemana = formatar(dataIso, { weekday: 'long' }).replace('-feira', '')

    return `${diaDaSemana}, ${formatar(dataIso, { day: 'numeric', month: 'long' })}`
}

export function abreviarDiaDaSemana(dataIso) {
    return formatar(dataIso, { weekday: 'short' }).replace('.', '').toUpperCase()
}

export function obterDiaDoMes(dataIso) {
    return paraData(dataIso).getUTCDate()
}

export function descreverDataCurta(dataIso) {
    const diaDaSemana = formatar(dataIso, { weekday: 'long' }).replace('-feira', '')
    const mes = formatar(dataIso, { month: 'short' }).replace('.', '')

    return `${capitalizar(diaDaSemana)}, ${obterDiaDoMes(dataIso)} ${mes}`
}

export function abreviarHora(hora) {
    const [horas, minutos] = hora.split(':')

    return minutos === '00' ? `${horas}h` : `${horas}h${minutos}`
}

export function descreverMomento(dataHoraIso) {
    const momento = new Date(dataHoraIso)
    const hora = momento.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

    if (momento.toDateString() === new Date().toDateString()) return `hoje, ${hora}`

    const mes = momento.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')

    return `${momento.getDate()} ${mes}, ${hora}`
}

export function descreverDataCompleta(dataIso) {
    return capitalizar(descreverData(dataIso))
}
