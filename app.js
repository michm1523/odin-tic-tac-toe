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

  const clearBoard = () => {
    board = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
  };

  return { placeMove, getBoard, clearBoard };
})();

const gameController = (function () {
  let gamePlaying = false;
  let currentTurn = 0;
  let players = new Array(2);

  const setup = (name1, name2) => {
    players[0] = createPlayer(name1, 1);
    players[1] = createPlayer(name2, 2);
  };

  const startGame = () => {
    if (!gamePlaying) {
      gameBoard.clearBoard();
      gamePlaying = true;
      currentTurn = 0;
    }
  };

  const checkGameOver = () => {
    for (let r = 0; r < 3; r++) {
      if (
        gameBoard.getBoard()[r][0] != 0 &&
        gameBoard.getBoard()[r][0] == gameBoard.getBoard()[r][1] &&
        gameBoard.getBoard()[r][0] == gameBoard.getBoard()[r][2]
      ) {
        return true;
      }
    }

    for (let c = 0; c < 3; c++) {
      if (
        gameBoard.getBoard()[0][c] != 0 &&
        gameBoard.getBoard()[0][c] == gameBoard.getBoard()[1][c] &&
        gameBoard.getBoard()[0][c] == gameBoard.getBoard()[2][c]
      ) {
        return true;
      }
    }

    if (
      gameBoard.getBoard()[0][0] != 0 &&
      gameBoard.getBoard()[0][0] == gameBoard.getBoard()[1][1] &&
      gameBoard.getBoard()[0][0] == gameBoard.getBoard()[2][2]
    ) {
      return true;
    }

    if (
      gameBoard.getBoard()[0][2] != 0 &&
      gameBoard.getBoard()[0][2] == gameBoard.getBoard()[1][1] &&
      gameBoard.getBoard()[0][2] == gameBoard.getBoard()[2][0]
    ) {
      return true;
    }

    return false;
  };

  const endGame = (player) => {
    console.log(player.getName() + " wins!");
    player.winGame();
    gamePlaying = false;
  };

  const playRound = (row, col) => {
    if (!gamePlaying || gameBoard.getBoard()[row][col] != 0) {
      console.log("invalid move");
      return;
    }

    gameBoard.placeMove(row, col, players[currentTurn].getMarker());

    if (checkGameOver()) {
      endGame(players[currentTurn]);
    }

    currentTurn = currentTurn == 1 ? 0 : 1;
  };

  const getPlayers = () => players;

  return { startGame, playRound, getPlayers, setup };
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
  const drawBoard = () => {};

  return { drawBoard };
})();

gameController.setup("p1", "p2");
