let players = [];
function pushPlayer(name, position) {
    players.push(name + "-" + position);
}
function printTeamRoster() {
    console.log("Danh sách đội bóng:");
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        console.log(
            `${i + 1}. Mã: ${parts[0]} | Tên: ${parts[1]} | Vị trí: ${parts[2]}`
        );
    }
}
let N = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

let positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];

for (let i = 0; i < N; i++) {
    console.log(`Nhập cầu thủ ${i + 1}:`);
    let id;
    let isUnique;

    do {
        id = prompt("Nhập mã cầu thủ:");
        isUnique = true;

        for (let j = 0; j < players.length; j++) {
            let existingId = players[j].split("-")[0];
            if (existingId === id) {
                console.log("Mã cầu thủ đã tồn tại, nhập lại!");
                isUnique = false;
                break;
            }
        }
    } while (!isUnique);
    let name;
    do {
        name = prompt("Nhập tên cầu thủ:");
    } while (name === "");
    let posChoice;
    do {
        posChoice = Number(
            prompt("Vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):")
        );
    } while (posChoice < 1 || posChoice > 4);

    let position = positions[posChoice - 1];
    pushPlayer(id + "-" + name, position);
}
printTeamRoster();