impl Solution {
    pub fn search_for_row(row_start_values: Vec<i32>, target: i32) -> Option<usize> {
        let mut start = 0;
        let mut end = row_start_values.len();
        let mut middle = (end + start)/2;

        while end > start {
            if row_start_values[middle] > target {
                if middle == 0 {
                    return None;
                }

                if row_start_values[middle - 1] <= target {
                    return Some(middle - 1);
                }

                end = middle - 1;
            } else {
                if middle == row_start_values.len() - 1 {
                    return Some(middle);
                }

                if row_start_values[middle + 1] > target {
                    return Some(middle);
                }

                start = middle + 1;
            }

            middle = (start + end)/2;
        }

        return None;
    }

    pub fn binary_search(array: Vec<i32>, target: i32) -> bool {
        let mut start = 0;
        let mut end = array.len();
        let mut middle = (end + start)/2;

        while end >= start && start < array.len() {
            println!("{:?}", vec![start, middle, end]);
            if array[middle] == target {
                return true;
            }

            if array[middle] > target {
                end = middle - 1;
            } else {
                start = middle + 1;
            }

            middle = (end + start)/2;
        }

        return false;
    }

    pub fn search_matrix(matrix: Vec<Vec<i32>>, target: i32) -> bool {
        let row_values : Vec<i32> = matrix.iter().map(|row| row[0]).collect();
        println!("{:?}", row_values);

        match Self::search_for_row(row_values, target) {
            Some(row_index) => {
                println!("{}", row_index);
                return Self::binary_search(matrix[row_index].clone(), target);
            }

            None => {
                return false;
            }
        }
    }
}
