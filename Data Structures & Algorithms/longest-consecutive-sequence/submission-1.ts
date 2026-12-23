type MapUpdateParameters = {
    start: number, 
    end: number, 
    startToEnd : Map<number, number>, 
    endToStart : Map<number, number>
}

class ConsecutiveSequenceMaps {
    private startToEnd : Map<number, number>
    private endToStart : Map<number, number>

    constructor() {
        this.startToEnd = new Map<number, number>();
        this.endToStart = new Map<number, number>();
    }

    insertSequence(
        start: number,
        end: number
    ): void {
        this.startToEnd.set(start, end);
        this.endToStart.set(end, start);
    }

    deleteSequence(
        start: number,
        end: number
    ): void {
        this.startToEnd.delete(start);
        this.endToStart.delete(end);
    }

    getStartOfSequenceByEnd(
        end: number
    ): number {
        return this.endToStart.get(end);
    }

    getEndOfSequenceByStart(
        start: number
    ): number {
        return this.startToEnd.get(start);
    }

    canInsertIntoStartOfSequence(
        value: number
    ): boolean {
        return this.startToEnd.has(value + 1);
    }

    canInsertIntoEndOfSequence(
        value: number
    ): boolean {
        return this.endToStart.has(value - 1);
    }
}

class Solution { 
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const sequenceMaps : ConsecutiveSequenceMaps = new ConsecutiveSequenceMaps();
        let longestSeenConsecutiveSequenceLength : number = 0;

        const seenElements : Set<number> = new Set<number>();

        // INVARIANTS
        // startToEnd and endToStart contain every disjoint consecutive sequence inside nums[0; i]
        // startToEnd maps a to b iff endToStart maps b to a
        for (let i = 0; i < nums.length; i++) {
            /**
             * try to insert nums[i] into a consecutive sequence
             * if this is not possible, then nums[i] is its own new consecutive sequence: insert it into both maps
             * if nums[i] can be inserted into two consecutive sequences, those sequences can be merged
             * merge the two sequences
             */
            let updatedSequenceLength : number = 0;

            const newValue : number = nums[i];

            if (seenElements.has(newValue)) { // newValue belongs to a sequence already
                continue;
            }

            seenElements.add(newValue);

            const canInsertIntoStart : boolean = sequenceMaps.canInsertIntoStartOfSequence(newValue);
            const canInsertIntoEnd : boolean = sequenceMaps.canInsertIntoEndOfSequence(newValue);

            if (canInsertIntoStart && canInsertIntoEnd) { // newValue is inserted between two disjoint sequences, these sequences should be merged
                const newSequenceStart : number = sequenceMaps.getStartOfSequenceByEnd(newValue - 1); // the sequence (newSequenceStart, ... newValue - 1) was seen
                const newSequenceEnd : number = sequenceMaps.getEndOfSequenceByStart(newValue + 1); // the sequence (newValue + 1, ... newSequenceEnd) was seen

                sequenceMaps.deleteSequence(newValue + 1, newSequenceEnd);
                sequenceMaps.deleteSequence(newSequenceStart, newValue - 1);

                sequenceMaps.insertSequence(newSequenceStart, newSequenceEnd);

                updatedSequenceLength = newSequenceEnd - newSequenceStart + 1;

            } else if (canInsertIntoStart) {
                const newSequenceEnd : number = sequenceMaps.getEndOfSequenceByStart(newValue + 1); // the sequence (newValue + 1, ... newSequenceEnd) was previously seen

                // insert (newValue, ... newSequenceEnd) into map
                sequenceMaps.deleteSequence(newValue + 1, newSequenceEnd);
                sequenceMaps.insertSequence(newValue, newSequenceEnd)

                updatedSequenceLength = newSequenceEnd - newValue + 1;
            } else if (canInsertIntoEnd) {
                const newSequenceStart : number = sequenceMaps.getStartOfSequenceByEnd(newValue - 1); // the sequence (newSequenceStart, ... newValue - 1) was previously seen

                sequenceMaps.deleteSequence(newSequenceStart, newValue - 1);
                sequenceMaps.insertSequence(newSequenceStart, newValue);

                updatedSequenceLength = newValue - newSequenceStart + 1;
            } else {
                // newValue is disjoint from all sequences already seen, it starts and ends its own sequence
                sequenceMaps.insertSequence(newValue, newValue);
                updatedSequenceLength = 1;
            }

            if (updatedSequenceLength > longestSeenConsecutiveSequenceLength) {
                longestSeenConsecutiveSequenceLength = updatedSequenceLength;
            }
        }

        return longestSeenConsecutiveSequenceLength;
    }
}
