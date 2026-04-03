// 1. وظيفة التنقل بين الصفحات الأساسية
function showSection(sectionId) {
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });

    const target = document.getElementById(sectionId);
    if (target) target.classList.add('active');

    const titles = {
        'dashboard': 'لوحة القيادة',
        'courses': 'دوراتي',
        'sessions': 'الجلسات',
        'attendance': 'تسجيل الحضور',
        'profile': 'الملف الشخصي'
    };
    
    if (document.getElementById('page-title')) {
        document.getElementById('page-title').innerText = titles[sectionId] || 'الرئيسية';
    }

    document.querySelectorAll('.sidebar-menu li').forEach(li => {
        li.classList.remove('active');
        const clickAttr = li.getAttribute('onclick');
        if (clickAttr && clickAttr.includes(`'${sectionId}'`)) {
            li.classList.add('active');
        }
    });
}

// 2. وظائف النوافذ المنبثقة (Modals) - هامة جداً لعمل زر الإضافة
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "block";
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "none";
    }
}

// إغلاق المودال عند الضغط خارجه (تعديل لضمان العمل)
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}

// 3. وظيفة حفظ المحاضرة (المعدلة)
function saveSession() {
    // يمكنك إضافة منطق لجلب القيم هنا
    const title = document.getElementById('sessionTitle').value;
    
    if(title === "") {
        alert("يرجى إدخال عنوان المحاضرة على الأقل");
        return;
    }

    alert("تمت إضافة المحاضرة '" + title + "' إلى الجدول بنجاح! ✅");
    closeModal('sessionModal');
    
    // إعادة تعيين الحقول
    document.getElementById('sessionForm').reset();
}

// 4. وظيفة حفظ الدورة
function saveCourse() {
    alert("تم حفظ بيانات الدورة الجديدة بنجاح! 📖");
    closeModal('courseModal');
    const courseForm = document.querySelector('#courseModal form');
    if(courseForm) courseForm.reset();
}

// 5. وظيفة تفاصيل الجلسة (Overlay)
function openSessionDetails(title, course, date, time, location) {
    const overlay = document.getElementById('sessionDetailsOverlay');
    if (!overlay) return;

    document.getElementById('view-title').innerText = "تفاصيل الجلسة: " + title;
    document.getElementById('view-course').innerText = course;
    document.getElementById('view-date').innerText = date;
    document.getElementById('view-time').innerText = time;
    document.getElementById('view-location').innerText = location;

    overlay.style.display = 'block';
    document.body.style.overflow = 'hidden'; 
}

function closeSessionDetails() {
    const overlay = document.getElementById('sessionDetailsOverlay');
    if (overlay) overlay.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// 6. تصدير إكسيل
function exportAttendanceToExcel() {
    try {
        const table = document.getElementById("attendanceTable");
        if (!table) {
            alert("لا يوجد جدول حضور لتصديره حالياً");
            return;
        }

        const rows = table.querySelectorAll("tbody tr");
        let data = [["رقم الطالب", "اسم الطالب", "حالة الحضور"]];

        rows.forEach(row => {
            const id = row.cells[0].innerText;
            const name = row.cells[1].innerText;
            const statusInput = row.querySelector('input[type="radio"]:checked');
            const status = statusInput ? statusInput.value : "لم يرصد";
            data.push([id, name, status]);
        });

        const ws = XLSX.utils.aoa_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "الحضور");
        XLSX.writeFile(wb, "حضور_جامعة_الغردقة.xlsx");
        
    } catch (e) {
        alert("حدث خطأ أثناء التصدير. تأكد من تحميل مكتبة XLSX.");
    }
}

// 7. الأمان ومعاينة الصور
function checkPasswordStrength() {
    const pass = document.getElementById('newPass').value;
    const meter = document.getElementById('strengthBar');
    if (!meter) return;

    meter.className = "strength-meter"; 
    if (pass.length === 0) meter.style.width = "0%";
    else if (pass.length < 6) { meter.classList.add('strength-weak'); meter.style.width = "30%"; }
    else if (pass.length < 10) { meter.classList.add('strength-medium'); meter.style.width = "60%"; }
    else { meter.classList.add('strength-strong'); meter.style.width = "100%"; }
}

function previewImage(input, previewId) {
    const preview = document.getElementById(previewId);
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
            preview.innerHTML = `<img src="${e.target.result}" style="max-width:100%; border-radius:8px;">`;
        };
        reader.readAsDataURL(input.files[0]);
    }
}

function logout() {
    if (confirm("هل أنت متأكد من رغبتك في تسجيل الخروج؟")) {
        window.location.href = "login.html";
    }
}