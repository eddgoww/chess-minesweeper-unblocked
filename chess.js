const game = new Chess();

const pieceValues = {
    p:100,
    n:320,
    b:330,
    r:500,
    q:900,
    k:20000
};

function evaluateBoard(){

    let score = 0;
    const board = game.board();

    for(const row of board){

        for(const piece of row){

            if(!piece) continue;

            const value = pieceValues[piece.type];

            if(piece.color === "b"){
                score += value;
            }else{
                score -= value;
            }
        }
    }

    return score;
}

function minimax(depth,maximizing){

    if(depth === 0 || game.game_over()){
        return evaluateBoard();
    }

    const moves = game.moves({verbose:true});

    if(maximizing){

        let best = -Infinity;

        for(const move of moves){

            game.move(move);

            best = Math.max(
                best,
                minimax(depth-1,false)
            );

            game.undo();
        }

        return best;
    }

    let best = Infinity;

    for(const move of moves){

        game.move(move);

        best = Math.min(
            best,
            minimax(depth-1,true)
        );

        game.undo();
    }

    return best;
}

function getBestMove(depth){

    let bestMove = null;
    let bestScore = -Infinity;

    const moves = game.moves({verbose:true});

    for(const move of moves){

        game.move(move);

        const score =
            minimax(depth-1,false);

        game.undo();

        if(score > bestScore){

            bestScore = score;
            bestMove = move;
        }
    }

    return bestMove;
}

function playRandomMove(){

    const moves =
        game.moves({verbose:true});

    const move =
        moves[Math.floor(
            Math.random()*moves.length
        )];

    game.move(move);

    updateStatus();
}

function computerMove(){

    if(game.game_over()) return;

    const difficulty =
        document.getElementById(
            "difficulty"
        ).value;

    if(difficulty === "baby"){

        playRandomMove();
        return;
    }

    let depth = 1;

    if(difficulty === "medium"){
        depth = 2;
    }

    if(difficulty === "hard"){
        depth = 3;
    }

    if(difficulty === "impossible"){
        depth = 4;
    }

    const move =
        getBestMove(depth);

    if(move){

        game.move(move);

        updateStatus();
    }
}

function undoMove(){

    const difficulty =
        document.getElementById(
            "difficulty"
        ).value;

    if(difficulty !== "baby"){

        alert(
            "Undo only works in Baby mode."
        );

        return;
    }

    game.undo();
    game.undo();

    updateStatus();
}

function updateStatus(){

    let text = "";

    if(game.in_checkmate()){

        text =
            game.turn()==="w"
            ? "Checkmate! Black wins."
            : "Checkmate! White wins.";

    }else if(game.in_draw()){

        text = "Draw.";

    }else if(game.in_check()){

        text =
            (game.turn()==="w"
            ? "White"
            : "Black")
            + " is in check.";

    }else{

        text =
            (game.turn()==="w"
            ? "White"
            : "Black")
            + " to move.";
    }

    document.getElementById(
        "status"
    ).textContent = text;
}

updateStatus();

document.getElementById(
    "difficulty"
).addEventListener(
    "change",
    updateStatus
);

setTimeout(
    computerMove,
    1000
);