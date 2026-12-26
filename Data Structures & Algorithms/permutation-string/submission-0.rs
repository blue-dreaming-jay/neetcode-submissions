impl Solution {
    pub fn str_to_occurrence_map(s1: &str) -> HashMap<char, i32> {
        let mut occurrence_map : HashMap<char, i32> = HashMap::new();
        for char in s1.chars() {
            match occurrence_map.get(&char) {
                Some(occurrences) => {
                    occurrence_map.insert(char, occurrences + 1);
                }

                None => {
                    occurrence_map.insert(char, 1);
                }
            }
        }

        return occurrence_map;
    }

    pub fn permutation_seen(occurrence_map: &HashMap<char, i32>) -> bool {
        for (_, value) in (*occurrence_map).iter() {
            if *value != 0 {
                return false;
            }
        }

        return true;
    }

    pub fn add_character(occurrence_map: &mut HashMap<char, i32>, character: char) -> char {
        match (*occurrence_map).get(&character) {
            Some(occurrences) => {
                (*occurrence_map).insert(character, occurrences - 1);
            }
            None => {
                ()
            }
        }
        return character;
    }

    pub fn drop_character(occurrence_map: &mut HashMap<char, i32>, character: char) -> char {
        match occurrence_map.get(&character) {
            Some(occurrence) => {
                occurrence_map.insert(character, occurrence + 1);
            }

            None => {
                ()
            }
        }

        return character;
    }

    pub fn check_inclusion(s1: String, s2: String) -> bool {
        let mut occurrence_map : HashMap<char, i32> = Self::str_to_occurrence_map(&s1);

        println!("{:?}", occurrence_map);

        if s1.len() > s2.len() {
            return false;
        }

        let mut window_left = 1;
        let mut window_right = s1.len();
        let s2_chars : Vec<char> = s2.chars().collect();

        for i in 0..window_right {
            let current_char = s2_chars[i];
            Self::add_character(&mut occurrence_map, current_char);
        }

        if Self::permutation_seen(&occurrence_map) {
            return true;
        }

        while window_right < s2.len() {
            println!("{:?}", occurrence_map);
            let dropped_char = s2_chars[window_left - 1];
            Self::drop_character(&mut occurrence_map, dropped_char);

            let new_char = s2_chars[window_right];
            Self::add_character(&mut occurrence_map, new_char);

            if Self::permutation_seen(&occurrence_map) {
                return true;
            }

            window_right = window_right + 1;
            window_left = window_left + 1;
        }

        return false;

    }
}
