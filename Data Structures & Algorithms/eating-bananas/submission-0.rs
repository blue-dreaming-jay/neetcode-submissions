impl Solution {
    pub fn time_to_consume(piles: &Vec<i32>, eating_rate: i32) -> i32 {
        let mut hours : i32 = 0;
        for pile in (*piles).iter() {
            if *pile <= eating_rate {
                hours = hours + 1;
            } else {
                let time_to_consume : f64 = ((*pile as f64)/(eating_rate as f64)).ceil();
                hours = hours + (time_to_consume as i32);
            }
        }

        return hours;
    }

    pub fn get_min_rate(piles: &Vec<i32>, hours: i32, max: i32) -> i32 {
        let mut start = 0;
        let mut end = max;
        let mut middle = (start + end)/2;

        while start < end {
            if Self::time_to_consume(piles, middle) <= hours {
                if Self::time_to_consume(piles, middle - 1) > hours {
                    return middle;
                }

                end = middle - 1;
            }
            else {
                if Self::time_to_consume(piles, middle + 1) <= hours {
                    return middle + 1;
                }

                start = middle + 1;
            }

            middle = (start + end)/2;
        }

        return max;
    }

    pub fn min_eating_speed(piles: Vec<i32>, h: i32) -> i32 {
       match piles.iter().max() {
        Some(max) => {
            return Self::get_min_rate(&piles, h, *max);
        }

        None => {
            return 0;
        }
       } 
    }
}
