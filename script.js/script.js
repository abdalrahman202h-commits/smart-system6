<script>
    // 1. إعدادات Firebase (تم دمج مفتاحك ورابط مشروعك)
    var firebaseConfig = {
        apiKey: "89uxCpKK608f1K1ZV1pJWrI3DazMkTXrkS9q3Aoa",
        databaseURL: "https://smart-electricity-system-7f64c-default-rtdb.firebaseio.com",
        authDomain: "smart-electricity-system-7f64c.firebaseapp.com",
        projectId: "smart-electricity-system-7f64c",
        // ... القيم الأخرى اختيارية ...
    };

    // تهيئة Firebase
    firebase.initializeApp(firebaseConfig);
    var database = firebase.database();
    // المسار للتحكم في حالة التشغيل/الإطفاء
    var controlRef = database.ref('control/light_status'); 

    // 2. دالة تبديل الحالة (تُستدعى عند الضغط على الزر)
    function toggleDevice() {
        // قراءة القيمة الحالية من قاعدة البيانات لتبديلها
        controlRef.once('value', function(snapshot) {
            var currentStatus = snapshot.val();
            var newStatus = !currentStatus; // عكس الحالة
            
            // كتابة الحالة الجديدة إلى قاعدة البيانات (التي تقرأها ESP32)
            controlRef.set(newStatus)
                .then(() => {
                    console.log("Status updated successfully to: " + newStatus);
                })
                .catch((error) => {
                    console.error("Error updating status: ", error);
                    alert("حدث خطأ أثناء الكتابة إلى Firebase: تأكد من قواعد الأمان.");
                });
        });
    }

    // 3. الاستماع للتغييرات (لتحديث واجهة المستخدم فوراً)
    controlRef.on('value', function(snapshot) {
        var status = snapshot.val();
        var statusElement = document.getElementById('deviceStatus');
        var button = document.getElementById('toggleButton');
        
        if (status === null) {
            // هذا يحدث إذا كان المسار /control/light_status غير موجود بعد في قاعدة البيانات
            statusElement.textContent = "المسار غير موجود في Firebase";
            statusElement.className = "status off";
            button.textContent = "إنشاء مسار القيمة (اضغط)";
        } else if (status) {
            statusElement.textContent = "حالة الجهاز: مُشغل ✅";
            statusElement.className = "status on";
            button.textContent = "إطفاء الجهاز";
        } else {
            statusElement.textContent = "حالة الجهاز: مُطفأ ❌";
            statusElement.className = "status off";
            button.textContent = "تشغيل الجهاز";
        }
    });
</script>