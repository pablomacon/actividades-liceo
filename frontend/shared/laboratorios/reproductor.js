/* Reproductor: navega por una traza calculada, sin ejecutar instrucciones. */
(function (root, factory) { const api = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Reproductor = api; })(globalThis, function () {
  class Reproductor {
    constructor(onChange, onFinish) { this.onChange=onChange; this.onFinish=onFinish; this.traza=[{a:0,b:0}]; this.indice=0; this.timer=null; this.velocidad=800; this.activo=false; }
    cargar(traza) { this.pausar(); this.traza=traza.map(x=>({...x})); this.indice=0; this.activo=false; this.onChange(this.indice); }
    avanzar() { if (this.indice < this.traza.length-1) this.indice++; this.onChange(this.indice); if (this.activo && this.indice === this.traza.length-1) { this.pausar(); this.activo=false; this.onFinish(); } }
    retroceder() { if (this.indice>0) this.indice--; this.onChange(this.indice); }
    iniciar() { this.activo=true; this.continuar(); }
    continuar() { if (!this.activo || this.timer) return; this.timer=setInterval(()=>this.avanzar(),this.velocidad); }
    pausar() { if (this.timer) clearInterval(this.timer); this.timer=null; }
    detener() { this.pausar(); this.activo=false; }
    ajustar(ms) { this.velocidad=ms; if (this.timer) { this.pausar(); this.continuar(); } }
  }
  return Reproductor;
});
