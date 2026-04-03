document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.querySelector('input[name="role"]:checked').value;

    // هنا يمكنك إضافة التحقق من البيانات الحقيقية
    console.log(`محاولة دخول: ${email} كرتبة ${role}`);

    // توجيه المستخدم لصفحة الـ Dashboard
    // بما أنك طلبت صفحة Dashboard للأدمن، سنوجهه إليها مباشرة
    if (role === 'admin') {
        window.location.href = 'index.html'; // اسم ملف Dashboard الذي برمجناه سابقاً
    } else {
        alert("صفحة المدرب قيد التطوير حالياً.");
    }
});