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
    // Tarja de serviços (html1): clicar num serviço rola até Serviços e destaca o cartão.
    $w('#html1').onMessage((event) => {
        const d = event.data || {};
        if (d.produzGo) ir(d.produzGo);
        if (d.svc) setTimeout(() => $w('#html6').postMessage({ svc: d.svc }), 400);
    });
    // Consultoria (html3): botão "Simule sua economia" rola até o simulador.
    $w('#html3').onMessage((event) => {
        const d = event.data || {};
        if (d.produzGo) ir(d.produzGo);
    });
    const s = wixLocation.query.s;
    if (s) setTimeout(() => ir(s), 800);
});
