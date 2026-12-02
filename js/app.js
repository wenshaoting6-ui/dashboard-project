import { initFranceWineMap, loadwinelayer, updateWineLayer } from './wine-map.js';

const helpDialog = document.getElementById('infoPopup');
const helpButton = document.getElementById('open-help');

const map = initFranceWineMap('map');
loadwinelayer(map).then((layer) => {
  window.winelayer = layer;
  import('./ui.js').then((uiModule) => {
    if (uiModule.initForm) {
      uiModule.initForm(
        'filter-panel',
        window.allWineData?.features || [],
        (filtered) => {
          updateWineLayer(window.winelayer, filtered);
        },
      );
    }
  });
});

if (helpButton && typeof helpDialog?.showModal === 'function') {
  helpButton.addEventListener('click', () => helpDialog.showModal());
  helpDialog.addEventListener('close', () => helpButton.focus());
  helpDialog.showModal();
}
