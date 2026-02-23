let playerIds = ["P001", "P002", "P003"];
let playerNames = ["Quang Hai", "Tien Linh", "Van Hau"];
let playerJerseyNumbers = [19, 22, 5];
function printTeamRoster() {
    for (let i = 0; i < playerIds.length; i++) {
        console.log(
            `${i + 1}. ${playerIds[i]} - ${playerNames[i]} - ${playerJerseyNumbers[i]}`
        );
    }
}
function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
    for (let i = 0; i < playerIds.length; i++) {
        if (playerIds[i] === playerId) {
            playerNames[i] = newName;
            playerJerseyNumbers[i] = newJerseyNumber;
            return true;
        }
    }
    return false;
}
let id = prompt("Nhập mã cầu thủ muốn cập nhật (ví dụ: P001):");

let found = false;
for (let i = 0; i < playerIds.length; i++) {
    if (playerIds[i] === id) {
        found = true;

        let newName = prompt("Nhập tên mới cho cầu thủ:");
        let newJersey;
        do {
            newJersey = Number(prompt("Nhập số áo mới (1 - 99):"));
        } while (newJersey < 1 || newJersey > 99);

        updatePlayerNameAndJersey(id, newName, newJersey);

        console.log("Cập nhật thành công!");
        console.log("Danh sách đội bóng sau khi cập nhật:");
        for (let j = 0; j < playerIds.length; j++) {
            console.log(
                `${j + 1}. ${playerIds[j]} - ${playerNames[j]} - ${playerJerseyNumbers[j]}`
            );
        }
        break;
    }
}

if (!found) {
    console.log("Không tìm thấy cầu thủ với mã này!");
}