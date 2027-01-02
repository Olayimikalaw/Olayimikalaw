function nightMode(){
  let hai=document.getElementById('nmb');
  let title=document.getElementById('body');
  let but=document.getElementById('nm' ).checked;
  let foot=document.getElementById('footer');
  let linkk=document.getElementById('ifab');
  
  if(but){
  hai.textContent='☀️';
  title.style.color='white';
  title.style.background='black';
  foot.style.color='white';
  linkk.style.color='#00FFFF';
  } 
  
  else{
  hai.textContent='🌙';
  title.style.color='black';
  title.style.background='white';
  foot.style.color='black';
  linkk.style.color='blue';
  } 
 }
  
