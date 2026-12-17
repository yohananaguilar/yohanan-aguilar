// Sugestão "Você quis dizer…?" para comandos desconhecidos (distância de edição).
// Distância de Damerau-Levenshtein (variante OSA): a troca de duas letras vizinhas conta como um erro só.
function editDistance(a, b) {
    const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 0; j <= b.length; j++) rows[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);

            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
            }
        }
    }

    return rows[a.length][b.length];
}

// Nomes curtos aceitam só 1 erro; nomes maiores aceitam 2, para não sugerir comandos sem relação.
export function suggestCommand(input, candidates) {
    const typed = input.toLowerCase();
    const maxDistance = typed.length <= 3 ? 1 : 2;

    const ranked = candidates
        .map(candidate => ({ candidate, distance: editDistance(typed, candidate) }))
        .filter(({ distance }) => distance <= maxDistance)
        .sort((a, b) => a.distance - b.distance || a.candidate.localeCompare(b.candidate));

    return ranked[0]?.candidate ?? null;
}
