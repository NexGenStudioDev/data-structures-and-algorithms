class Solution {
public:
    int minimumBuckets(string hamsters) {

        int len = hamsters.size();
        int food = 0;

        for (int P1 = 0; P1 < len; P1++) {

            // Skip empty positions and food buckets
            if (hamsters[P1] != 'H') {
                continue;
            }

            // Case 1: Hamster already has food on its left
            if (P1 > 0 && hamsters[P1 - 1] == 'F') {
                continue;
            }

            // Case 2: Prefer placing food on the right
            else if (P1 + 1 < len && hamsters[P1 + 1] == '.') {
                hamsters[P1 + 1] = 'F';
                food++;
            }

            // Case 3: Otherwise, place food on the left
            else if (P1 > 0 && hamsters[P1 - 1] == '.') {
                hamsters[P1 - 1] = 'F';
                food++;
            }

            // Case 4: Feeding the hamster is impossible
            else {
                return -1;
            }
        }

        return food;
    }
};