function suggestCareer() {
    let interest = document.getElementById("interest").value;
    let result = document.getElementById("result");

    if (interest === "coding") {
        result.innerHTML = "Recommended Careers: Software Developer, Web Developer, AI Engineer";
    } 
    else if (interest === "science") {
        result.innerHTML = "Recommended Careers: Doctor, Scientist, Engineer";
    } 
    else if (interest === "business") {
        result.innerHTML = "Recommended Careers: Accountant, Manager, Entrepreneur";
    } 
    else if (interest === "creative") {
        result.innerHTML = "Recommended Careers: Graphic Designer, Animator, UI/UX Designer";
    } 
    else if (interest === "teaching") {
        result.innerHTML = "Recommended Careers: Teacher, Professor, Trainer";
    } 
    else {
        result.innerHTML = "Please select your interest.";
    }
}