/*
Tạo 2 mảng 
    1. Chứa tên cầu thủ
    2. Chứa số bàn tương ứng


*/
let playerList = [];
let goalList = [];
let choose;

do {
    choose = +prompt(`
        1. Nhập cầu thủ mới
        2. Xem danh sách đội hình
        3. Xem thành tích toàn đội
        4. Tìm vua phá lưới
        0. Thoát
    `);

    switch (choose) {

        case 0:
            console.log("Thoát chương trình");
            break;

        case 1:
            let name = prompt("Mời nhập tên cầu thủ");
            let goal = +prompt("Mời nhập số bàn thắng");
            addPlayer(name, goal);
            break;

        case 2:
            showSquad();
            break;

        case 3:
            console.log("Tổng số bàn toàn đội:", getTotalGoals());
            break;

        case 4:
            if (goalList.length === 0) {
                console.log("Chưa có dữ liệu!");
            } else {
                let max = findMostGoals(goalList);
                console.log("Vua phá lưới ghi được:", max, "bàn");

                let index = goalList.indexOf(max);
                console.log("Cầu thủ:", playerList[index]);
            }
            break;

        default:
            console.log("Lựa chọn không hợp lệ!");
    }

} while (choose !== 0);

function addPlayer(name, goal) {
    playerList.push(name);
    goalList.push(goal);
    console.log(`Thêm cầu thủ ${name} thành công!`);
}

function showSquad() {
    for (let i = 0; i < playerList.length; i++) {
        console.log(`${i + 1} ${playerList[i]} - ${goalList[i]} bàn`);
    }
}

function getTotalGoals() {
    let sum = 0;
    for (let i = 0; i < goalList.length; i++) {
        sum += goalList[i];
    }
    return sum;
}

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