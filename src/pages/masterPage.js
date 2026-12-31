// Menu do topo (html10): fora da página inicial, leva o visitante à seção escolhida na página inicial.
import wixLocation from 'wix-location';

$w.onReady(function () {
    $w('#html10').onMessage((event) => {
        const go = event.data && event.data.produzGo;
        if (!go) return;
        if (go === 'blog') { wixLocation.to('/blog'); return; }
        const p = wixLocation.path;
        const inicio = !p.length || p[0] === '' || p[0] === 'novo-site';
        if (!inicio) wixLocation.to('/?s=' + go);
    });
});
