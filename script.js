let display = document.getElementById("display");
// Thêm ký tự vào ô hiển thị
function appendValue(value) {
display.value += value;
}
// Xóa toàn bộ nội dung
function clearDisplay() {
display.value = "";
}
// Xóa ký tự cuối cùng
function deleteLast() {
display.value = display.value.slice(0, -1);
}
// Tính toán kết quả
function calculate() {
try {
display.value = eval(display.value); // tính toán biểu thức
} catch {
display.value = "Lỗi";
}
} 

