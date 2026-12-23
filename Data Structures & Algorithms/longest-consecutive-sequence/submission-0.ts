class Solution {


    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const startToEnd : Map<number, number> = new Map<number, number>(); // maps the start of a consecutive sequence to the sequence's end
        const endToStart : Map<number, number> = new Map<number, number>(); // maps the end of a consecutive sequence to the sequence's start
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

            const canInsertIntoStart : boolean = startToEnd.has(newValue + 1);
            const canInsertIntoEnd : boolean = endToStart.has(newValue - 1);

            if (canInsertIntoStart && canInsertIntoEnd) { // newValue is inserted between two disjoint sequences, these sequences should be merged
                const newSequenceStart : number = endToStart.get(newValue - 1); // the sequence (newSequenceStart, ... newValue - 1) was seen
                const newSequenceEnd : number = startToEnd.get(newValue + 1); // the sequence (newValue + 1, ... newSequenceEnd) was seen

                // insert (newSequenceStart, ... newSequenceEnd) into both maps
                startToEnd.set(newSequenceStart, newSequenceEnd); 
                endToStart.set(newSequenceEnd, newSequenceStart);

                // delete the sequences that were just merged
                startToEnd.delete(newValue + 1); 
                endToStart.delete(newValue - 1);
                
                updatedSequenceLength = newSequenceEnd - newSequenceStart + 1;

            } else if (canInsertIntoStart) {
                const newSequenceEnd : number = startToEnd.get(newValue + 1); // the sequence (newValue + 1, ... newSequenceEnd) was previously seen

                // insert (newValue, ... newSequenceEnd) into map
                startToEnd.set(newValue, newSequenceEnd);

                // delete old (newValue + 1, ... newSequenceEnd) sequence
                startToEnd.delete(newValue + 1);

                // update endToStart with new start value
                endToStart.set(newSequenceEnd, newValue);

                updatedSequenceLength = newSequenceEnd - newValue + 1;
            } else if (canInsertIntoEnd) {
                const newSequenceStart : number = endToStart.get(newValue - 1); // the sequence (newSequenceStart, ... newValue - 1) was previously seen

                // insert (newSequenceStart, ... newValue) into map
                endToStart.set(newValue, newSequenceStart);

                // delete old (newSequenceStart, ... newValue - 1) sequence
                endToStart.delete(newValue - 1);

                // update startToEnd with new end value
                startToEnd.set(newSequenceStart, newValue);
                updatedSequenceLength = newValue - newSequenceStart + 1;
            } else {
                if (!startToEnd.has(newValue)) {
                    startToEnd.set(newValue, newValue);
                }
                // newValue cannot be inserted, it starts and ends its own sequence
                startToEnd.set(newValue, newValue);
                endToStart.set(newValue, newValue);
                updatedSequenceLength = 1;
            }

            if (updatedSequenceLength > longestSeenConsecutiveSequenceLength) {
                longestSeenConsecutiveSequenceLength = updatedSequenceLength;
            }
        }

        return longestSeenConsecutiveSequenceLength;
    }
}
