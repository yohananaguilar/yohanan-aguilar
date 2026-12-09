// Navegação entre seções a partir de comandos, atalhos e da URL.
import { navigateToView } from '../../core/router.js';
import { syncVirtualPath } from '../features/filesystem.js';

// Abre uma seção mantendo o diretório virtual em sincronia.
export function openSection(viewKey) {
    syncVirtualPath(`/root/${viewKey}`);
    navigateToView(viewKey);
}
