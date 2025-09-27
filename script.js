function previewForm() {
  const form = document.getElementById("visitForm");
  const preview = document.getElementById("preview");
  const alertBox = document.getElementById("alert-box");

  let valid = true;
  let emptyFields = [];
  // مطلوبات أساسية
  for (let el of form.querySelectorAll("input[required],select[required],textarea[required]")) {
    if (!el.value) { 
      emptyFields.push(el.previousElementSibling ? el.previousElementSibling.textContent : el.name); 
      valid = false;
    }
  }

  if (!valid) {
    alertBox.style.color = "#c02c2c";
    alertBox.innerHTML = "هناك حقول مطلوبة لم تُعبأ: <b>" + emptyFields.join(", ") + "</b>";
    preview.style.display = "none";
    return;
  }

  alertBox.style.color = "#289078";
  alertBox.innerHTML = "كل الحقول الضرورية تم ملؤها. يمكن معاينة المعلومات أدناه:";

  let txt = "";
  const formData = new FormData(form);
  formData.forEach((value, key) => {
    if(key==="supervisor_signature"||key==="teacher_signature"){return;}
    if(value) txt += <span style='font-weight:bold;'>${form.querySelector('[name="'+key+'"]').previousElementSibling.textContent}:</span> ${value}<br>;
  });
  // إضافة التواقيع دون معاينة الداتا الشخصية
  txt += <span style='font-weight:bold;color:#555;'>(موقعة من الزائر والمعلم بعد الاعتماد)</span>;
  preview.innerHTML = txt;
  preview.style.display = "block";
}