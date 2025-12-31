const gameBoard = (function () {
  let board = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];

  const placeMove = (row, col, marker) => {
    board[row][col] = marker;
  };

  const getBoard = () => board;

  const getTurn = () => currentTurn;

  const clearBoard = () => {
    board = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
  };

  return { placeMove, getBoard, clearBoard, getTurn };
})();

const gameController = (function () {
  let gamePlaying = false;
  let currentTurn;
  let previousStartingTurn;
  let players = new Array(2);

  const setup = (name1, name2) => {
    players[0] = createPlayer(name1, 1);
    players[1] = createPlayer(name2, 2);
    previousStartingTurn = 1;
  };

  const startGame = () => {
    if (gamePlaying) {
      previousStartingTurn = previousStartingTurn == 0 ? 1 : 0;
    }
    gameBoard.clearBoard();
    gamePlaying = true;
    currentTurn = previousStartingTurn == 0 ? 1 : 0;
    displayController.clearResult();
    displayController.update();
  };

  const checkGameResult = () => {
    for (let r = 0; r < 3; r++) {
      if (
        gameBoard.getBoard()[r][0] != 0 &&
        gameBoard.getBoard()[r][0] == gameBoard.getBoard()[r][1] &&
        gameBoard.getBoard()[r][0] == gameBoard.getBoard()[r][2]
      ) {
        return "win";
      }
    }

    for (let c = 0; c < 3; c++) {
      if (
        gameBoard.getBoard()[0][c] != 0 &&
        gameBoard.getBoard()[0][c] == gameBoard.getBoard()[1][c] &&
        gameBoard.getBoard()[0][c] == gameBoard.getBoard()[2][c]
      ) {
        return "win";
      }
    }

    if (
      gameBoard.getBoard()[0][0] != 0 &&
      gameBoard.getBoard()[0][0] == gameBoard.getBoard()[1][1] &&
      gameBoard.getBoard()[0][0] == gameBoard.getBoard()[2][2]
    ) {
      return "win";
    }

    if (
      gameBoard.getBoard()[0][2] != 0 &&
      gameBoard.getBoard()[0][2] == gameBoard.getBoard()[1][1] &&
      gameBoard.getBoard()[0][2] == gameBoard.getBoard()[2][0]
    ) {
      return "win";
    }

    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (gameBoard.getBoard()[r][c] == 0) {
          return "not done";
        }
      }
    }

    return "draw";
  };

  const endGame = (player) => {
    if (player) player.winGame();
    gamePlaying = false;
    previousStartingTurn = previousStartingTurn == 0 ? 1 : 0;
    gameFinished = true;
  };

  const playRound = (row, col) => {
    if (!gamePlaying || gameBoard.getBoard()[row][col] != 0) {
      console.log("invalid move");
      return;
    }

    gameBoard.placeMove(row, col, players[currentTurn].getMarker());

    if (checkGameResult() == "win") {
      endGame(players[currentTurn]);
      displayController.displayResult(currentTurn);
    } else if (checkGameResult() == "draw") {
      endGame(null);
      displayController.displayResult(2);
    } else {
      currentTurn = currentTurn == 1 ? 0 : 1;
    }

    displayController.update();
  };

  const getPlayers = () => players;
  const getTurn = () => currentTurn;

  return { startGame, playRound, getPlayers, setup, getTurn };
})();

function createPlayer(name, marker) {
  let wins = 0;

  const winGame = () => {
    wins++;
  };

  const getWins = () => wins;
  const getName = () => name;
  const getMarker = () => marker;

  return { getName, getMarker, getWins, winGame };
}

const displayController = (function () {
  const pieces = ["", "X", "O"];
  const tiles = document.querySelectorAll(".tile");
  for (let i = 0; i < 9; i++) {
    tiles[i].addEventListener("click", (e) => {
      gameController.playRound(Math.floor(i / 3), i % 3);
    });
  }

  const newGameBtn = document.querySelector(".new-game");
  newGameBtn.addEventListener("click", (e) => {
    gameController.startGame();
  });

  const player1Info = document.querySelector(".player-1");
  const player2Info = document.querySelector(".player-2");

  const update = () => {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        tiles[r * 3 + c].textContent = pieces[gameBoard.getBoard()[r][c]];
      }
    }

    if (gameController.getTurn() == 0) {
      player1Info.classList.add("current-player");
      player2Info.classList.remove("current-player");
    } else {
      player2Info.classList.add("current-player");
      player1Info.classList.remove("current-player");
    }

    player1Info.children[1].textContent = `Wins: ${gameController
      .getPlayers()[0]
      .getWins()}`;
    player2Info.children[1].textContent = `Wins: ${gameController
      .getPlayers()[1]
      .getWins()}`;
  };

  const resultText = document.querySelector(".result");

  const displayResult = (result) => {
    if (result == 2) {
      resultText.textContent = "It's a draw.";
    } else {
      resultText.textContent = `${gameController
        .getPlayers()
        [result].getName()} wins!`;
    }
  };

  const clearResult = () => {
    resultText.textContent = "";
  };

  const dialog = document.querySelector("dialog");
  const form = document.querySelector("form");
  const input1 = document.querySelector("#player-1-name");
  const input2 = document.querySelector("#player-2-name");

  dialog.showModal();

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    gameController.setup(input1.value, input2.value);
    player1Info.children[0].textContent = `${input1.value}: X`;
    player2Info.children[0].textContent = `${input2.value}: O`;
    gameController.startGame();
    dialog.close();
  });

  return { update, displayResult, clearResult };
})();

gameController.setup("p1", "p2");
