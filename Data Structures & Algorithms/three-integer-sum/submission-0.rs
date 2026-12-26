impl Solution {
    pub fn generate_triplets_for_value(nums: Vec<i32>, value: i32) -> HashSet<Vec<i32>> {
        let mut seen = HashSet::new();
        let target : i32 = 0 - value;
        let mut triplets_sum_to_zero: HashSet<Vec<i32>> = HashSet::new();

        for i in nums.iter() {
            if seen.contains(&(target - i)) {
                let mut triplet : Vec<i32> = vec![value, *i, target - i];
                triplet.sort();
                triplets_sum_to_zero.insert(triplet);
            }

            seen.insert(i);
        }

        return triplets_sum_to_zero;
    }

    pub fn three_sum(nums: Vec<i32>) -> Vec<Vec<i32>> {
        let mut triplets = HashSet::new();
        for (idx, value) in nums.iter().enumerate() {
            let mut nums_without_value = nums.clone();
            nums_without_value.swap_remove(idx);
            let triplets_with_value = Self::generate_triplets_for_value(nums_without_value, *value);

            triplets.extend(triplets_with_value);
        }

        return triplets.into_iter().collect();
    }
}
