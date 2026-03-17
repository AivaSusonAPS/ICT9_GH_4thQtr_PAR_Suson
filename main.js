// Participation Activity 2

function compute_rank() {

    let math_score = Number(document.getElementById('math_score').value);

    if (math_score >=95 && math_score<=100) {
        window.alert('gold');
    } 
    else if (math_score >=90 && math_score <=94 ) {
        window.alert('silver');
    } 
    else if (math_score >=85 && math_score <=89 ) {
        window.alert('bronze');
    } 
    else if (math_score >=80 && math_score <=84 ) {
        window.alert('merit');
    } 
    else {
        window.alert("Invalid");
    }
}