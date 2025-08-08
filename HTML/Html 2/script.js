function calculate(){
    let inpt=Number(document.getElementById("input").value)
    let amt=0
    if (inpt<=50)
        amt=inpt*0.75
    else if(inpt>50 && inpt<=150)
        amt=37.5+(inpt-50)
    else if(inpt>150 && inpt<=250)
        amt=37.5+100+((inpt-150)*1.30)
    else
        amt=37.5+100+101.3+((inpt-250)+1.50)
    let result=document.getElementById("result")
    result.innerHTML="Your EB bill is " + amt + "rs"

}