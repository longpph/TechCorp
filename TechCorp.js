function calculateBonus(globalBaseSalary, globalPerformanceScore){
    return globalBaseSalary * (globalPerformanceScore - 1);
}
// 2. Logic tính thuế (10% nếu tổng thu nhập > 10 triệu)
function calculateTax(globalBaseSalary, bonus){
    let totalIncome = globalBaseSalary + bonus;
    let tax = 0;
    if (totalIncome > 10000000) {
        return totalIncome * 0.1;
    }
    return 0;
}

function calculateNetSalary(globalBaseSalary, bonus, tax){
    return (globalBaseSalary + bonus) - tax;
}

function formatCurrency(netSalary){
    let formattedSalary = netSalary.toLocaleString('vi-VN') + " VNĐ";
    console.log("Lương thực nhận của nhân viên là: " + formattedSalary);
}

let bonusSalary = calculateBonus(15000000, 1.2);
let tax = calculateTax(15000000, bonusSalary);
let netSalary = calculateNetSalary(15000000, bonusSalary, tax);
formatCurrency(netSalary);