let totalCount = 0;
let lostCount = 0;

// Hàm để hiển thị thống kê
function updateDisplay() {
    document.getElementById('totalCount').innerText = totalCount;
    document.getElementById('lostCount').innerText = lostCount;
    document.getElementById('countDivided').innerText = Math.floor(totalCount / 4);
    document.getElementById('countRemainder').innerText = totalCount % 4;
}

// Sự kiện đăng nhập
document.getElementById('loginButton').addEventListener('click', function() {
    const loginInput = document.getElementById('loginInput').value;
    const passwordInput = document.getElementById('passwordInput').value;

    // Kiểm tra thông tin đăng nhập
    if ((loginInput === "0584226789" && passwordInput === "95495K9l8J") || (loginInput === "admin" && passwordInput === "000000")) {
        alert('Bạn đã đăng nhập với tài khoản quản trị!');
        startCamera(); // Bắt đầu camera khi đăng nhập thành công
    } else {
        alert('Thông tin đăng nhập không hợp lệ!');
    }
});

// Giả lập khởi động camera
function startCamera() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('camera').style.display = 'block';
    
    // Hiển thị hình ảnh Wukong
    document.getElementById('wukongImage').style.display = 'block';

    // Ở đây bạn có thể thêm mã để bắt đầu camera và xử lý hình ảnh
    // Lập trình thật sự để nhận diện quân cờ sẽ cần thêm thư viện như OpenCV.js hoặc TensorFlow.js
    // Giả lập tăng quân cờ
    setInterval(() => {
        totalCount++;
        updateDisplay();
    }, 5000); // Tăng mỗi 5 giây cho mục đích giả lập
}

// Chức năng hiện/ẩn mật khẩu
document.getElementById('togglePassword').addEventListener('click', function() {
    const passwordInput = document.getElementById('passwordInput');
    const toggleButton = document.getElementById('togglePassword');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleButton.innerText = 'Ẩn';
    } else {
        passwordInput.type = 'password';
        toggleButton.innerText = 'Hiện';
    }
});