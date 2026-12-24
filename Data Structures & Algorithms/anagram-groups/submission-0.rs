impl Solution {
    pub fn sort_str(str: &str) -> String {
        let mut str_char: Vec<char> = str.chars().collect();
        str_char.sort();
        return str_char.iter().collect();
    }

    pub fn group_anagrams(strs: Vec<String>) -> Vec<Vec<String>> {
        let mut anagrams: HashMap<String, Vec<String>> = HashMap::new();
        for elem in strs.iter() {
            let sorted_str: String = Self::sort_str(elem);
            let anagram_group: Option<&mut Vec<String>> = anagrams.get_mut(&sorted_str);

            match anagram_group {
                None => { anagrams.insert(sorted_str, vec![elem.clone()]); },
                Some(grp) => grp.push(elem.clone()) 
            }
        }

        return anagrams.values().cloned().collect();
    }
}
