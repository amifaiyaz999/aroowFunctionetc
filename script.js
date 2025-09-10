let num1 = `60`;
let num2 = 9;
let is_faiyaz_student = true
document.writeln(typeof(num1));
document.writeln(typeof(is_faiyaz_student))
document.writeln(typeof(9))
try{
    document.getElementById(`type_conversion`).textContent=(Number(num1)+(num2));
    const my_str = `Hello World`;
    const new_str = my_str.replace( `World`,`Scholar Boys`);
    document.getElementById(`replace`).innerHTML = new_str;

    const my_str2 = my_str.search( `or`);
    document.getElementById(`search`).innerHTML = my_str2;

    let add = (a,b) =>a+b;
    document.getElementById(`arrow`).innerHTML = add(3,5);

}
catch(err){
    document.getElementById(`error`).innerHTML = err;
}