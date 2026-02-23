let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];
function printTeamRoster() {
    console.log("DANH SÁCH ĐỘI BÓNG:");
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        console.log(
            `${i + 1}. ${parts[0]} | ${parts[1]} | ${parts[2]}`
        );
    }
}
function countPlayerByPostion(players) {
    let count = {};

    for (let i = 0; i < players.length; i++) {
        let position = players[i].split("-")[2];

        if (count[position] === undefined) {
            count[position] = 1;
        } else {
            count[position]++;
        }
    }
    return count;
}
function hasGoalkeeper() {
    for (let i = 0; i < players.length; i++) {
        let position = players[i].split("-")[2];
        if (position === "Thủ môn") {
            return true;
        }
    }
    return false;
}
printTeamRoster();

let result = countPlayerByPostion(players);
console.log("SỐ LƯỢNG CẦU THỦ THEO VỊ TRÍ:", result);

console.log("ĐỘI BÓNG CÓ THỦ MÔN KHÔNG?", hasGoalkeeper());