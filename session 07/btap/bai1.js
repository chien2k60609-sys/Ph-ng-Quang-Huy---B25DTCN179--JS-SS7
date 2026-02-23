let players = [];
let goals = [];

function addPlayer(name, goal) {
    players.push(name);
    goals.push(goal);
    console.log("=> Đã thêm cầu thủ...");
}
function showSquad() {
    if (players.length === 0) {
        console.log("Đội bóng hiện chưa có cầu thủ nào!");
        return;
    }

    console.log("Danh sách đội bóng:");
    for (let i = 0; i < players.length; i++) {
        console.log(`${i + 1}. ${players[i]} - ${goals[i]} bàn`);
    }
}
const getTotalGoals = function () {
    let total = 0;
    for (let i = 0; i < goals.length; i++) {
        total += goals[i];
    }
    return total;
};
function findMostGoals(goalsArray) {
    if (goalsArray.length === 0) return 0;

    let max = goalsArray[0];
    for (let i = 1; i < goalsArray.length; i++) {
        if (goalsArray[i] > max) {
            max = goalsArray[i];
        }
    }
    return max;
}
let choice;

do {
    choice = Number(prompt(
        `--- QUẢN LÝ ĐỘI BÓNG ---
1. Nhập cầu thủ mới
2. Xem danh sách đội hình
3. Xem thành tích toàn đội
4. Tìm Vua phá lưới
0. Thoát
Người dùng chọn:`));

    switch (choice) {
        case 1:
            let name = prompt("Nhập tên:");
            let goal = Number(prompt("Nhập số bàn thắng:"));
            addPlayer(name, goal);
            console.log(`=> Đã thêm ${name} thành công.`);
            break;

        case 2:
            showSquad();
            break;

        case 3:
            let totalGoals = getTotalGoals();
            console.log(`=> Tổng số bàn thắng của cả đội là: ${totalGoals} bàn.`);
            break;

        case 4:
            let maxGoals = findMostGoals(goals);
            console.log(`=> Vua phá lưới hiện tại ghi được: ${maxGoals} bàn.`);
            break;

        case 0:
            console.log("Đã thoát chương trình.");
            break;

        default:
            console.log("Lựa chọn không hợp lệ!");
    }
} while (choice !== 0);