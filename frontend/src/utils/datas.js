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

export function nomearDia(dataIso, hojeIso) {
    if (dataIso === hojeIso) return 'Hoje'
    if (dataIso === somarDias(hojeIso, 1)) return 'Amanhã'

    return capitalizar(formatar(dataIso, { weekday: 'long' }))
}

export function descreverData(dataIso) {
    const diaDaSemana = formatar(dataIso, { weekday: 'long' }).replace('-feira', '')

    return `${diaDaSemana}, ${formatar(dataIso, { day: 'numeric', month: 'long' })}`
}

export function descreverDataCompleta(dataIso) {
    return capitalizar(descreverData(dataIso))
}
