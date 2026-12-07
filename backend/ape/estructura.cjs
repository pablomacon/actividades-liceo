'use strict';

// Analiza todas las ramas, incluidas las que el intérprete no recorrerá.
function validar(ast, laboratorio, etapa, limites) {
  if (!Array.isArray(ast)) throw Error('AST inválido');
  let cantidad=0, incompleto=false;
  const esRobot=laboratorio==='ape-robot-01', esAscensor=laboratorio==='ape-ascensor-01';
  function nodo(x, profundidad) {
    if (x==null) { incompleto=true; return false; }
    if (typeof x!=='object'||Array.isArray(x)) throw Error('Nodo inválido');
    if (++cantidad>limites.bloques) throw Error('Demasiados nodos');
    if (profundidad>limites.profundidad_ast) throw Error('AST demasiado profundo');
    return true;
  }
  function expresion(x, esperado, d) {
    if(!nodo(x,d))return;
    let tipo;
    switch(x.tipo){
      case 'numero': if(!Number.isSafeInteger(x.valor))throw Error('Número inválido'); tipo='numero'; break;
      case 'texto': if(typeof x.valor!=='string'||x.valor.length>200)throw Error('Texto inválido'); tipo='texto'; break;
      case 'variable': if(!(esAscensor?(x.nombre==='piso_actual'||(etapa>=2&&x.nombre==='destino')):x.nombre==='agua'))throw Error('Variable no autorizada'); tipo='numero';break;
      case 'aritmetica': if(!['+','-'].includes(x.op))throw Error('Operador no autorizado'); expresion(x.a,'numero',d+1);expresion(x.b,'numero',d+1);tipo='numero';break;
      case 'comparar': if(esAscensor&&etapa<2)throw Error('Comparación no disponible'); if(!['==','!=','<','>','<=','>='].includes(x.op))throw Error('Operador no autorizado');expresion(x.a,'numero',d+1);expresion(x.b,'numero',d+1);tipo='booleano';break;
      case 'logica': if(esAscensor&&etapa<4)throw Error('Operador no disponible');if(!['no','y','o'].includes(x.op))throw Error('Operador no autorizado');expresion(x.a,'booleano',d+1);if(x.op!=='no')expresion(x.b,'booleano',d+1);else if(x.b!=null)throw Error('Operando adicional inválido');tipo='booleano';break;
      default: throw Error('Expresión desconocida');
    }
    if(esperado==='numero'&&tipo!=='numero'||esperado==='booleano'&&tipo!=='booleano'||esperado==='salida'&&!['numero','texto'].includes(tipo))throw Error('Tipo de expresión inválido');
  }
  function lista(xs,d){
    if(xs==null){incompleto=true;return;} if(!Array.isArray(xs))throw Error('Cuerpo inválido');
    for(const x of xs){if(!nodo(x,d))continue;
      if(esRobot){switch(x.tipo){
        case 'avanzar':break;
        case 'recoger':if(etapa<3)throw Error('Bloque no disponible');break;
        case 'repetir':if(etapa<2)throw Error('Bloque no disponible');if(x.veces==null)incompleto=true;else if(!Number.isInteger(x.veces)||x.veces<1||x.veces>1000)throw Error('Repetición inválida');lista(x.cuerpo,d+1);break;
        case 'si':case 'mientras':if(etapa<(x.tipo==='si'?3:4))throw Error('Bloque no disponible');if(x.condicion==null)incompleto=true;else if(!['paquete','libre'].includes(x.condicion)||(x.condicion==='libre'&&etapa<4))throw Error('Condición inválida');lista(x.cuerpo,d+1);break;
        default:throw Error('Instrucción desconocida');
      }continue;}
      switch(x.tipo){
        case 'establecer':case 'cambiar':if(x.variable!==(esAscensor?'piso_actual':'agua'))throw Error('Variable no autorizada');expresion(x.valor,'numero',d+1);break;
        case 'mostrar':expresion(x.valor,'salida',d+1);break;
        case 'repetir':case 'mientras':if(esAscensor&&etapa<2)throw Error('Bloque no disponible');expresion(x.tipo==='repetir'?x.veces:x.condicion,x.tipo==='repetir'?'numero':'booleano',d+1);lista(x.cuerpo,d+1);break;
        case 'si':if(esAscensor&&etapa<3)throw Error('Bloque no disponible');expresion(x.condicion,'booleano',d+1);lista(x.cuerpo,d+1);if(x.sino!==undefined)lista(x.sino,d+1);break;
        default:throw Error('Instrucción desconocida');
      }
    }
  }
  lista(ast,1);return {incompleto,nodos:cantidad};
}
module.exports={validar};
