// Página inicial: o menu do topo (html10) rola até cada bloco.
import wixLocation from 'wix-location';
import wixWindow from 'wix-window';

const ALVO = {
    consultoria: '#html3',
    casos: '#html2',
    simulador: '#html5',
    servicos: '#html6',
    solucao: '#html7',
    contato: '#html8',
    trabalhe: '#html9'
};

function ir(go) {
    if (go === 'topo' || !ALVO[go]) { wixWindow.scrollTo(0, 0); return; }
    $w(ALVO[go]).scrollTo();
}

$w.onReady(function () {
    $w('#html10').onMessage((event) => {
        const go = event.data && event.data.produzGo;
        if (go) ir(go);
    });
    const s = wixLocation.query.s;
    if (s) setTimeout(() => ir(s), 800);
});
