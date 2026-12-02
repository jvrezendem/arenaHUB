let moduloQuadras

export function carregarQuadras() {
    moduloQuadras ??= import('./Quadras.jsx')
    return moduloQuadras
}
