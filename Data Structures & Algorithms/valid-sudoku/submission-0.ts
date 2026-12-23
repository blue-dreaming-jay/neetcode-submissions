const EMPTY_SQUARE : string = '.';
const SUDOKU_BOARD_LEN : number = 9;

class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */


    containsNoDuplicateDigits(arr: string[]) : boolean {
        const digitsSeen: Set<string> = new Set<string>();
        for (const value of arr) {
            if (value === EMPTY_SQUARE) {
                continue;
            }
            if (digitsSeen.has(value)) {
                return false;
            }
            digitsSeen.add(value);
        }

        return true;
    }

    boardToColumnsArray(board: string[][]) : string[][] {
        const columnsArray : string[][] = [];
        for (let i = 0; i < SUDOKU_BOARD_LEN; i++) {
            columnsArray.push(board.map((row : string[]) => row[i]));
        }

        return columnsArray;
    }

    boardToSquaresArray(board: string[][]) : string[][] {
        const squaresArray : string[][] = [];
        for (let i = 0; i < SUDOKU_BOARD_LEN; i += 3) {
            for (let j = 0; j < SUDOKU_BOARD_LEN; j += 3) {
                squaresArray.push(board
                .slice(i, i+3)
                .flatMap((row: string[]) => row.slice(j, j+3))
                );
            }
        }

        return squaresArray;
    }

    isValidSudoku(board: string[][]): boolean {

        const rowsValid : boolean = board.every((row : string[]) => this.containsNoDuplicateDigits(row));
        const columnsValid : boolean = this.boardToColumnsArray(board).every((column : string[]) => this.containsNoDuplicateDigits(column));
        const squaresValid : boolean = this.boardToSquaresArray(board).every((square : string[]) => this.containsNoDuplicateDigits(square));

        return rowsValid && columnsValid && squaresValid;
        // check all rows
        // check all columns
        // check all squares
        /**
         * function that verifies if an array of strings is valid in Sudoku
         * function that converts board into columns
         * function that converts board into squares
         */
    }
}
