function collectData(){
  const langel=document.getElementsByName("languageProficiency")

  for(let i=0;i<langel.length;i++){
    if(langel[i].checked){
      console.log(`Selected language is:${langel[i].value}`)
    }

  }
}


