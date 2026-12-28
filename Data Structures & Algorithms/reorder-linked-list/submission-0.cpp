/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */

class Solution {
public:
    void reorderList(ListNode* head) {
        int length = 0;
        vector<ListNode*> nodes = vector<ListNode*>();

        while (head != nullptr) {
            length += 1;
            nodes.emplace_back(head);

            head = head -> next;
        }

        int first_current_position = 0;
        int last_current_position = length - 1;
        ListNode* first = nodes[0];
        ListNode* last = nodes[length - 1];

        int num_iterations = (length % 2 == 0) ? (length/2 - 1) : length/2;

        for (int i = 0; i < num_iterations; i++) {
            ListNode* second = nodes[first_current_position+1];
            ListNode* second_last = nodes[last_current_position-1];

            first->next = last;
            last->next = second;
            second_last->next = nullptr;

            first = second;
            last = second_last;

            last_current_position -= 1;
            first_current_position += 1;
        }
    }
};
