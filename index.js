let select1 = document.getElementById('select1');
let select2 = document.getElementById('select2');
let btn0 = document.getElementById('btn0');
let h4 = document.getElementById('h4')
let inp1 = document.getElementById('inp1');
let inp2 = document.getElementById('inp2');
let btn = document.getElementById('btn')
let h3 = document.getElementById('h3')
let span1 = document.getElementById('span1')
let btn3 = document.getElementById("btn3")
function h(){
    setTimeout(() => {
        h4.innerText = '';
        h3.innerText = '';
    }, 1000);
}
btn0.onclick = function(){
    if(select1.value === ""){
        h4.innerText = 'Please Choose the unit (GB / MB)';
        h();
        return;
    }
    if(select2.value === ""){
        h4.innerText = 'Please Select speed unit (MB/s or Mbps)';
        h();
        return;
    }
    localStorage.select1value = select1.value;
    localStorage.select2value = select2.value;
    abbreviation()
}
window.onload = function(){
    if(localStorage.select1value != "" && localStorage.select1value != undefined && localStorage.select2value != "" && localStorage.select2value != undefined){
        abbreviation()
    }
}
function abbreviation(){
    inp1.style.display = 'block';
    inp2.style.display = 'block';
    btn.style.display = 'inline-block';
    select2.style.display = 'none';
    select1.style.display = 'none';
    btn0.style.display = 'none'
    inp1.placeholder = 'Enter file size in ' + localStorage.select1value;
    inp2.placeholder = "Enter internet speed in " + localStorage.select2value;
}
function acount(){
    if(inp1.value === ""){
        h3.innerText = 'Please Enter file size ' + localStorage.select1value;
        h();
        return;
    }
    if(inp2.value === ""){
        h3.innerText = 'Please Enter internet speed ' + localStorage.select2value;
        h();
        return;
    }
    let numberinp1 = Number(inp1.value);
    let numberinp2 = Number(inp2.value);
    let result;
    let result2;
    if(localStorage.select1value === "GB"){
        result = numberinp1 *1024
    }else{
        result = numberinp1;
    }
    if(localStorage.select2value === "Mbps"){
        result2 = numberinp2/8;
    }else{
        result2 = numberinp2;
    }
    console.log(result)
    console.log(result2)
    let second = result / result2;
    console.log(second)
    let hours = Math.floor(second / 3600);
    console.log(hours + " hours")
    let minute  =Math.floor(second % 3600 /60);
    console.log(minute)
    let RemainingSeconds = Math.floor(second % 60);
    console.log(RemainingSeconds)
    span1.style.display = 'block'
    span1.innerHTML = `Estimated Time: <b>${hours}h ${minute}m ${RemainingSeconds}s</b>`;
    btn3.style.display = 'inline-block';
    inp1.value = '';
    inp2.value ='';
}
btn.onclick = function(){
    acount();
}
btn3.onclick = function(){
    span1.style.display = 'none';
    inp1.style.display = 'none';
    inp2.style.display = 'none';
    btn.style.display = 'none';
    select1.style.display = 'block';
    select2.style.display = 'block';
    btn3.style.display = 'none';
    btn0.style.display = 'inline-block';
    localStorage.clear();
    console.clear();
}