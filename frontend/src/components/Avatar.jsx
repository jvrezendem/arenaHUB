export default function Avatar({ nome }) {
    const partes = nome.trim().split(/\s+/)
    const ultima = partes.length > 1 ? partes[partes.length - 1][0] : ''
    const iniciais = (partes[0][0] + ultima).toUpperCase()

    return <span className="avatar" aria-hidden="true">{iniciais}</span>
}
