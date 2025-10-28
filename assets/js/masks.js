// Input masks without external libraries
(function(){
  function onlyDigits(v){ return v.replace(/\D/g,''); }

  function maskCPF(v){
    v = onlyDigits(v).slice(0,11);
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    return v;
  }

  function maskCEP(v){
    v = onlyDigits(v).slice(0,8);
    v = v.replace(/(\d{5})(\d{1,3})$/, '$1-$2');
    return v;
  }

  function maskPhone(v){
    v = onlyDigits(v).slice(0,11);
    if(v.length <= 10){
      v = v.replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{4})(\d)/, '$1-$2');
    }else{
      v = v.replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2');
    }
    return v;
  }

  function attachMask(id, fn){
    const el = document.getElementById(id);
    if(!el) return;
    el.addEventListener('input', e=>{
      const pos = el.selectionStart;
      el.value = fn(el.value);
    });
    el.addEventListener('blur', e=>{
      el.value = fn(el.value);
    });
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    attachMask('cpf', maskCPF);
    attachMask('cep', maskCEP);
    attachMask('phone', maskPhone);
  });
})();