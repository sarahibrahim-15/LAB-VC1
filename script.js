  var body = document.getElementById("body");

        function darkmode()
        {
            body.classList.toggle("dmode");
        }

var btn = document.getElementById("showBtn");

btn.addEventListener("click", showResult);
function showResult() {

    var tagValue = document.getElementById("tagInput").value;

   
    var tagCount = 0;
    if (tagValue !== "") 
    {
        tagCount = document.getElementsByTagName(tagValue).length;
    }

   var classValue = document.getElementById("classInput").value;
    var idValue    = document.getElementById("idInput").value;
    var nameValue  = document.getElementById("nameInput").value;

  
    var classCount = document.getElementsByClassName(classValue).length;

    var idCount = document.getElementById(idValue) ? 1 : 0;

  
    var nameCount = document.getElementsByName(nameValue).length;


    var result =
        "Number Of " + tagValue + " : " + tagCount +
        " Classes : " + classCount +
        " Ids : " + idCount +
        " Names : " + nameCount;

    document.getElementById("output").value = result;
}

// ====================================

var idCounter = 1;

document.getElementById("addBtn").addEventListener("click", addStudent);

function addStudent() {
    //هنمسك الinput بتاع ال name and age
    var nameInput = document.getElementById("name");
    var ageInput = document.getElementById("age");
    //وهنا ديفاية الايرور ف الاول
    var nameError = document.getElementById("nameError");
    var ageError = document.getElementById("ageError");

    //هندي الايرور تيكست فاضي وعلشان لما نيجي نضيف من جديد يمسح الايرورز القديمة
    nameError.innerText = "";
    ageError.innerText = "";
//هنا هنحط قيمة ال input بتاع ال name اللي مسكناه ف name وبردو نفس الكلام مع ا age
    var name = nameInput.value.trim();
    var age = ageInput.value;
//ده متغير ب ترو دلوقتي 
    var isValid = true;
//هنا بنشيك لو الاسم فاضي يروح يدي ايرور ويخلي الvalid ب false
    if (name === "") {
        nameError.innerText = "Student Name is Required";
        isValid = false;
    } else if (name.length <= 3) { //لو اللي فوق ب false يدخل هنا يشيك ان الاسم يبقي اكتر من 3 لو اقل يطلع ايرور
        nameError.innerText = "Name Length must be greater than 3";
        isValid = false;
    }
//نفس الكلام
    if (age === "") {
        ageError.innerText = "Age is Required";
        isValid = false;
    } else if (age <= 18) {
        ageError.innerText = "Age must be greater than 18";
        isValid = false;
    }
// هنا لو td hdv,v ساعتها ال valid هتبقي false  ف لما تدخل ال if تبقي  ب true  ف ال return تتنفذ ان هو يخرج برا الدالة كلها لان في غلط 
    if (!isValid)
    {
        return;
    }
    //لو مفيش غلط هيكمل عادي ويحط الداتا ف الجدول
//هنا هنمسك الجدول ونعمل جواه ال tr نحطها ف متغير
    var tableBody = document.getElementById("tableBody");
    var row = document.createElement("tr");
//المتغير اللي حطيت فيه ال tr هنبدا نحط فيه العناصر
    row.innerHTML =
        "<td>" + idCounter + "</td>" +
        "<td>" + name + "</td>" +
        "<td>" + age + "</td>" +
        "<td><a onclick='deleteStudent(this)'>delete Student</a></td>";//tis هنا تعود ع ال a

    tableBody.appendChild(row);
    idCounter++;
//بيصفر الinput بعد ما يضيف
    nameInput.value = "";
    ageInput.value = "";
}

function deleteStudent(element) {
    var row = element.parentElement.parentElement;// كانه هنا بيقول ال a.td.t
    row.remove();
}
