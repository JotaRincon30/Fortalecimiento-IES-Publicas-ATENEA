// Reemplaza el entorno del visor de Claude para que el tablero funcione como pagina estatica.
(function(){const __D=window.__D,__C={},__R={};
window.dash={data(i){if(__C[i]){const c=__C[i];return{status:'ok',data:c.fn(...c.inputs.map(x=>__D[x]))}}return{status:'ok',data:__D[i]}},
calc(i,o){__C[i]=o},draw(n,f){if(f)__R[n]=f;document.querySelectorAll(`[data-draw="${n}"]`).forEach(e=>{__R[n]&&__R[n](e)})},setLink(){},params(){return{}}};})();
